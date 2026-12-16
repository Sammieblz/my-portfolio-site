import { FORMSPREE_ENDPOINT } from '$app/env/private';
import { json } from '@sveltejs/kit';
import { fields, honeypot, validateContact } from '#lib/contact.js';
import { profile } from '#lib/portfolio.js';
import { contactRetryAfter } from '#lib/server/contact-rate.js';

export const prerender = false;
export const config = { maxDuration: 15 };

const defaultEndpoint = 'https://formspree.io/f/mqkvbjro';
const allowedFields = new Set([...fields.map(({ name }) => name), honeypot]);
const maxBodyBytes = 64 * 1024;

function reply(request, status, message, options = {}) {
	const headers = {
		'Cache-Control': 'no-store',
		'X-Content-Type-Options': 'nosniff',
		'X-Robots-Tag': 'noindex',
		...(options.retryAfter && { 'Retry-After': String(options.retryAfter) })
	};
	const ok = status < 400;
	if (request.headers.get('accept')?.includes('application/json')) {
		return json({ ok, message, ...(options.errors && { errors: options.errors }) }, { status, headers });
	}

	// This fallback contains only application-owned strings and never echoes submitted values.
	const title = ok ? 'Message sent' : 'Message unavailable';
	return new Response(
		`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title} | Samuel Ndubuisi</title></head><body><main><h1>${title}</h1><p>${message}</p><p><a href="/#contact">Back to contact</a> or <a href="mailto:${profile.email}">email Samuel</a>.</p></main></body></html>`,
		{
			status,
			headers: {
				...headers,
				'Content-Type': 'text/html; charset=utf-8',
				'Content-Security-Policy': "default-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'"
			}
		}
	);
}

async function readBody(request) {
	if (Number(request.headers.get('content-length')) > maxBodyBytes) return null;
	const reader = request.body?.getReader();
	if (!reader) return '';

	const decoder = new TextDecoder('utf-8', { fatal: true });
	let bytes = 0;
	let text = '';
	try {
		while (true) {
			const { done, value } = await reader.read();
			if (done) return text + decoder.decode();
			bytes += value.byteLength;
			if (bytes > maxBodyBytes) {
				void reader.cancel().catch(() => {});
				return null;
			}
			text += decoder.decode(value, { stream: true });
		}
	} finally {
		reader.releaseLock();
	}
}

function parseFields(body, contentType) {
	if (contentType === 'application/json') return JSON.parse(body);

	const params = new URLSearchParams(body);
	const data = Object.fromEntries(params);
	if (Object.keys(data).length !== params.size) throw new Error('Repeated form field');
	return data;
}

export async function POST({ request, url, getClientAddress, fetch }) {
	if (url.search) return reply(request, 400, 'Send contact fields in the request body.');
	if (request.headers.get('origin') !== url.origin) {
		return reply(request, 403, 'Open the contact form on this site and try again.');
	}

	const contentType = request.headers.get('content-type')?.split(';')[0].trim().toLowerCase();
	if (contentType !== 'application/json' && contentType !== 'application/x-www-form-urlencoded') {
		return reply(request, 415, 'The contact form accepts text fields only.');
	}

	const retryAfter = contactRetryAfter(getClientAddress());
	if (retryAfter) {
		return reply(request, 429, 'Too many submissions. Please wait before trying again.', { retryAfter });
	}

	let raw;
	try {
		const body = await readBody(request);
		if (body === null) return reply(request, 413, 'The submission is too large.');
		raw = parseFields(body, contentType);
	} catch {
		return reply(request, 400, 'The contact form data could not be read.');
	}

	if (!raw || typeof raw !== 'object' || Array.isArray(raw) ||
		Object.entries(raw).some(([key, value]) => !allowedFields.has(key) || typeof value !== 'string')) {
		return reply(request, 400, 'The contact form contains an unsupported field.');
	}

	const confirmation = 'Thanks for reaching out. Your message was sent.';
	if (raw[honeypot]) return reply(request, 200, confirmation);

	const values = Object.fromEntries(fields.map(({ name }) => [name, raw[name] ?? '']));
	const { data, errors } = validateContact(values);
	if (Object.keys(errors).length) {
		return reply(request, 422, 'Check your name, email, and message and try again.', { errors });
	}

	const endpoint = FORMSPREE_ENDPOINT || defaultEndpoint;
	const deliveryError = 'Your message could not be sent. Please try again or use the email link.';
	if (!/^https:\/\/formspree\.io\/f\/[A-Za-z0-9]+$/.test(endpoint)) {
		return reply(request, 503, deliveryError);
	}

	try {
		const upstream = await fetch(endpoint, {
			method: 'POST',
			redirect: 'error',
			headers: { accept: 'application/json', 'content-type': 'application/json' },
			body: JSON.stringify({
				name: data.name,
				email: data.email,
				subject: data.subject || 'Portfolio contact',
				_subject: 'Portfolio contact',
				message: data.message
			}),
			signal: AbortSignal.timeout(8000)
		});
		void upstream.body?.cancel().catch(() => {});
		if (upstream.status === 429) {
			return reply(request, 429, 'Message delivery is busy. Please try again in a minute.', { retryAfter: 60 });
		}
		if (!upstream.ok) return reply(request, 503, deliveryError);
		return reply(request, 200, confirmation);
	} catch {
		return reply(request, 503, deliveryError);
	}
}
