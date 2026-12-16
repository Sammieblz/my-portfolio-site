import { error } from '@sveltejs/kit';
import { projects } from '#lib/portfolio.js';

export const entries = () => projects.map(({ id }) => ({ id }));

export function load({ params }) {
	const index = projects.findIndex(({ id }) => id === params.id);
	if (index === -1) error(404, 'Project not found');

	const next = projects[(index + 1) % projects.length];
	return { project: projects[index], next: { id: next.id, title: next.title } };
}
