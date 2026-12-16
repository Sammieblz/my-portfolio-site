import { projects } from '#lib/portfolio.js';
import { absoluteUrl, projectPath } from '#lib/site.js';

export const prerender = true;

export function GET() {
	const paths = ['/', ...projects.map(({ id }) => projectPath(id))];
	const entries = paths.map((path) => `  <url><loc>${absoluteUrl(path)}</loc></url>`).join('\n');

	return new Response(
		`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`,
		{ headers: { 'Content-Type': 'application/xml; charset=utf-8' } }
	);
}
