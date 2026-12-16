<script>
	import Icon from '#lib/Icon.svelte';
	import Pills from '#lib/Pills.svelte';
	import ProjectLinks from '#lib/ProjectLinks.svelte';
	import Seo from '#lib/Seo.svelte';
	import { experiments, profile } from '#lib/portfolio.js';
	import { absoluteUrl, projectPath } from '#lib/site.js';

	let { data } = $props();
	const project = $derived(data.project);
	const fromShowcase = $derived(experiments.some(({ id }) => id === project.id));
	const title = $derived(`${project.searchTitle} | ${profile.name}`);
	const path = $derived(projectPath(project.id));
	const image = $derived(`/social/${project.id}.jpg`);
	const projectSchema = $derived({
		'@context': 'https://schema.org',
		'@type': 'WebPage',
		name: title,
		url: absoluteUrl(path),
		description: project.description,
		primaryImageOfPage: { '@type': 'ImageObject', contentUrl: absoluteUrl(image) },
		author: { '@type': 'Person', '@id': `${absoluteUrl('/')}#samuel`, name: profile.name },
		about: { '@type': 'SoftwareApplication', name: project.title }
	});
</script>

<Seo {title} {path} {image} description={project.description} imageAlt={project.alt} structuredData={projectSchema} />

<header class="detail-nav">
	<div class="frame nav">
		<a class="wordmark" href="/" aria-label="Samuel Ndubuisi, home">SN<span>.</span></a>
		<a class="text-link" href={fromShowcase ? '/#showcase' : '/#work'}><Icon name="arrowLeft" /> {fromShowcase ? 'Back to showcase' : 'Back to work'}</a>
	</div>
</header>
<main class="frame project-detail section-space">
	<h1>{project.title}</h1>
	<p class="detail-intro">{project.description}</p>
	<ProjectLinks {project} />
	<figure class={`detail-image project-${project.id}`}><img src={project.image} alt={project.alt} width={project.imageSize?.[0]} height={project.imageSize?.[1]} fetchpriority="high" /></figure>
	<section class="detail-body" aria-labelledby="detail-title">
		<h2 id="detail-title">About the project</h2>
		<div>
			<p>{project.detail ?? project.description}</p>
			<Pills items={project.stack} />
			{#if project.id === 'khonsu'}
				<figure class="detail-secondary">
					<img src="/media/khonsu-observation.webp" alt="A sample grayscale SPHEREx observation frame" loading="lazy" />
					<figcaption>SPHEREx observation frame from the Khonsu project.</figcaption>
				</figure>
			{:else if project.id === 'tholi'}
				<figure class="detail-secondary">
					<img src="/media/tholi-guide.webp" alt="Tholi Guide panel showing an instruction and a destination field" loading="lazy" />
					<figcaption>Tholi’s guide panel keeps the next step visible.</figcaption>
				</figure>
			{:else if project.id === 'eyepause'}
				<figure class="detail-secondary">
					<img src="/media/eyepause-open.webp" alt="EyePause demo with eyes open and playback active" loading="lazy" />
					<figcaption>EyePause’s camera-free demo with playback active.</figcaption>
				</figure>
			{/if}
		</div>
	</section>
	<nav class="related-project" aria-label="Explore another project">
		<a class="text-link" href={fromShowcase ? '/#showcase' : '/#work'}><Icon name="arrowLeft" /> {fromShowcase ? 'All demos' : 'Selected work'}</a>
		<a class="text-link" href={projectPath(data.next.id)}>Next project <span>{data.next.title}</span> <Icon name="arrowRight" /></a>
	</nav>
</main>
<footer class="detail-footer"><div class="frame footer-bar mono"><span>Samuel Ndubuisi</span><a href={`mailto:${profile.email}`}>Contact <Icon name="arrowUpRight" /></a></div></footer>
