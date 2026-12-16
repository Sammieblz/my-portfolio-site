<script>
	import { onMount, tick } from 'svelte';
	import { fields, honeypot, validateContact } from './contact.js';
	import Icon from './Icon.svelte';

	const emptyFields = () => Object.fromEntries(fields.map(({ name }) => [name, '']));
	let values = $state(emptyFields());
	let errors = $state({});
	let touched = $state({});
	let enhanced = $state(false);
	let pending = $state(false);
	let feedback = $state(null);
	let form;
	let controller;

	onMount(() => {
		enhanced = true;
		return () => {
			const request = controller;
			controller = null;
			request?.abort();
		};
	});

	function checkField(name) {
		touched[name] = true;
		errors[name] = validateContact(values).errors[name];
	}

	function updateField(name, value) {
		values[name] = value;
		if (touched[name]) checkField(name);
		if (feedback?.type === 'success') feedback = null;
	}

	async function showErrors(fieldErrors) {
		errors = fieldErrors;
		const firstField = fields.find(({ name }) => fieldErrors[name]);
		if (!firstField) return;
		for (const { name } of fields) touched[name] = true;
		await tick();
		form?.elements.namedItem(firstField.name)?.focus();
	}

	async function submit(event) {
		event.preventDefault();
		if (pending) return;

		const formData = new FormData(event.currentTarget);
		const input = Object.fromEntries(formData);
		const validated = validateContact(input);
		feedback = null;
		if (Object.keys(validated.errors).length) {
			await showErrors(validated.errors);
			return;
		}

		pending = true;
		const requestController = new AbortController();
		controller = requestController;
		const deadline = setTimeout(() => requestController.abort(), 15000);
		let serverErrors;

		try {
			const response = await fetch(form.action, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
				body: JSON.stringify({ ...validated.data, [honeypot]: input[honeypot] }),
				signal: requestController.signal
			});
			const result = await response.json().catch(() => null);

			if (response.ok && result?.ok === true) {
				feedback = { type: 'success', message: 'Thanks for reaching out. Your message was sent.' };
				form.reset();
				values = emptyFields();
				touched = {};
				errors = {};
			} else if (response.status === 422 && result?.errors) {
				serverErrors = result.errors;
			} else if (response.status === 429) {
				const seconds = Number(response.headers.get('retry-after'));
				const wait = seconds > 60 ? ` in about ${Math.ceil(seconds / 60)} minutes` : ' in a minute';
				feedback = { type: 'error', message: `Too many submissions. Please try again${wait}.` };
			} else {
				feedback = { type: 'error', message: 'Your message could not be sent. Please try again or use the email link.' };
			}
		} catch {
			if (controller === requestController) {
				feedback = { type: 'error', message: 'The connection failed. Your message is still here. Please try again.' };
			}
		} finally {
			clearTimeout(deadline);
			if (controller === requestController) controller = null;
			pending = false;
		}

		if (serverErrors) await showErrors(serverErrors);
	}
</script>

<div class="contact-card">
	<h3 id="contact-form-title">Send a message</h3>
	<form bind:this={form} action="/api/contact" method="post" novalidate={enhanced} onsubmit={submit} aria-labelledby="contact-form-title">
		<div class="contact-fields">
			{#each fields as field (field.name)}
				{@const inputId = `contact-${field.name}`}
				{@const error = errors[field.name]}
				<div class="contact-field" class:wide={field.name === 'subject' || field.name === 'message'}>
					<label for={inputId}>{field.label}</label>
					{#if field.name === 'message'}
						<textarea
							id={inputId}
							name={field.name}
							rows="5"
							required
							maxlength={field.max}
							readonly={pending}
							value={values[field.name]}
							aria-invalid={error ? 'true' : undefined}
							aria-describedby={error ? `${inputId}-error` : undefined}
							oninput={(event) => updateField(field.name, event.currentTarget.value)}
							onblur={() => checkField(field.name)}
						></textarea>
					{:else}
						<input
							id={inputId}
							name={field.name}
							type={field.type ?? 'text'}
							autocomplete={field.autocomplete}
							required={field.required}
							maxlength={field.max}
							readonly={pending}
							value={values[field.name]}
							aria-invalid={error ? 'true' : undefined}
							aria-describedby={error ? `${inputId}-error` : undefined}
							oninput={(event) => updateField(field.name, event.currentTarget.value)}
							onblur={() => checkField(field.name)}
						/>
					{/if}
					{#if error}<p id={`${inputId}-error`} class="field-error">{error}</p>{/if}
				</div>
			{/each}
		</div>

		<div hidden>
			<label for="contact-website">Leave this field empty</label>
			<input id="contact-website" name={honeypot} type="text" tabindex="-1" autocomplete="off" />
		</div>

		<div class="contact-submit">
			<p>Messages are delivered through Formspree.</p>
			<button class="button send-button" type="submit" disabled={pending}>
				{pending ? 'Sending…' : 'Send message'} <Icon name="send" />
			</button>
		</div>
		<div role="status" aria-atomic="true">
			{#if feedback}
				<p class="contact-feedback" class:success={feedback.type === 'success'}>
					<Icon name={feedback.type === 'success' ? 'check' : 'warningTriangle'} /> {feedback.message}
				</p>
			{:else if pending}
				<span class="sr-only">Sending your message.</span>
			{/if}
		</div>
	</form>
</div>

<style>
	.contact-card {
		padding: clamp(1.1rem, 3vw, 2rem);
		background: var(--paper);
		border-top: .26rem solid #fa8059;
		color: var(--ink);
		min-width: 0;
	}
	h3 {
		font: 700 clamp(2.3rem, 4vw, 3.5rem)/.95 var(--display);
		letter-spacing: -.015em;
		margin-bottom: 1.25rem;
	}
	.contact-fields {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: .9rem 1rem;
	}
	.wide { grid-column: 1 / -1; }
	label { display: block; font-weight: 700; margin-bottom: .24rem; }
	input, textarea {
		display: block;
		width: 100%;
		min-height: 2.9rem;
		padding: .65rem .73rem;
		border: 1px solid #a9a295;
		border-radius: 0;
		background: #fffdf8;
		color: var(--ink);
		font: inherit;
		transition: border-color 160ms ease, background-color 160ms ease;
	}
	input:focus, textarea:focus {
		border-color: var(--rust);
		outline: 2px solid var(--rust);
		outline-offset: 2px;
	}
	textarea { resize: vertical; }
	[aria-invalid='true'] { border-color: #a42b23; background: #fff4ec; }
	.field-error {
		color: #8c241d;
		font-size: .86rem;
		margin-top: .4rem;
		transition: opacity 150ms var(--ease-out);
		@starting-style { opacity: 0; }
	}
	.contact-submit {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: .6rem 1rem;
		flex-wrap: wrap;
		margin-top: 1rem;
	}
	.contact-submit > p { font-size: .83rem; color: var(--muted); }
	.send-button { border: 0; background: var(--ink); color: var(--paper); min-width: 9.2rem; min-height: 2.9rem; }
	.send-button:disabled { opacity: .75; cursor: wait; }
	.contact-feedback {
		display: flex;
		align-items: flex-start;
		gap: .45rem;
		margin-top: .85rem;
		padding: .6rem .75rem;
		background: #fae3dd;
		color: #7e2720;
		transition: opacity 150ms var(--ease-out), transform 200ms var(--ease-out);
		@starting-style { opacity: 0; }
	}
	.contact-feedback.success { background: #e5eddb; color: #264120; }
	@media (prefers-reduced-motion: no-preference) {
		.contact-feedback.success { @starting-style { transform: translateY(5px); } }
	}
	@media (hover: hover) and (pointer: fine) {
		.send-button:not(:disabled):hover { background: #573027; }
		input:hover, textarea:hover { border-color: var(--rust); }
	}
	@media (max-width: 470px) {
		.contact-fields { grid-template-columns: minmax(0, 1fr); }
	}
</style>
