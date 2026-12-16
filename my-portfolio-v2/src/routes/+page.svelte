<script>
	import { onMount } from 'svelte';
	import ContactForm from '#lib/ContactForm.svelte';
	import Icon from '#lib/Icon.svelte';
	import Pills from '#lib/Pills.svelte';
	import Seo from '#lib/Seo.svelte';
	import Showcase from '#lib/Showcase.svelte';
	import { profile, featured, experience, smallerProjects } from '#lib/portfolio.js';
	import { absoluteUrl, homeDescription, homeTitle, projectPath } from '#lib/site.js';

	const homepage = absoluteUrl('/');
	const profileSchema = {
		'@context': 'https://schema.org',
		'@type': 'ProfilePage',
		name: homeTitle,
		url: homepage,
		description: homeDescription,
		mainEntity: {
			'@type': 'Person',
			'@id': `${homepage}#samuel`,
			name: profile.name,
			jobTitle: profile.role,
			url: homepage,
			image: absoluteUrl('/media/samuel-hero.webp'),
			sameAs: [profile.github, profile.linkedin],
			alumniOf: { '@type': 'CollegeOrUniversity', name: 'University of Akron' }
		}
	};

	let root;

	onMount(() => {
		let active = true;
		let cleanup;
		import('#lib/motion.js')
			.then(({ enhancePortfolio }) => {
				if (active) cleanup = enhancePortfolio(root);
			})
			.catch((error) => console.warn('Portfolio motion could not load.', error));
		return () => {
			active = false;
			cleanup?.();
		};
	});
</script>

<Seo
	title={homeTitle}
	description={homeDescription}
	path="/"
	image="/social/portfolio.jpg"
	imageAlt="Samuel Ndubuisi, software engineer in Greater Cleveland"
	structuredData={profileSchema}
/>

<a class="skip" href="#main">Skip to content</a>
<div bind:this={root} id="top">
	<header class="hero" data-hero>
		<div class="hero-grid" aria-hidden="true"></div>
		<div class="frame nav">
			<a class="wordmark" href="#top" aria-label="Samuel Ndubuisi, home">SN<span>.</span></a>
			<nav aria-label="Main navigation">
				<a href="#work">Work</a>
				<a href="#showcase">Showcase</a>
				<a href="#about">About</a>
			</nav>
			<a class="button nav-contact" href="#contact">Contact <Icon name="arrowUpRight" /></a>
		</div>

		<div class="hero-type-back" data-hero-back aria-hidden="true">
			<span data-hero-word>NDUBUISI</span>
		</div>
		<div class="hero-depth" data-hero-depth>
			<div class="hero-tilt" data-hero-tilt>
				<img class="hero-portrait" data-hero-image src="/media/samuel-hero.webp" alt="" width="907" height="1360" fetchpriority="high" />
			</div>
		</div>

		<div class="frame hero-content">
			<div class="hero-intro">
				<p class="hero-role">Software engineer</p>
				<p>I build full-stack applications, AI tools, and machine vision systems.</p>
			</div>
			<a class="hero-feature" data-hero-card href="/work/khonsu">
				<img src="/media/khonsu.webp" alt="" width="420" height="240" />
				<span><span>Khonsu</span><Icon name="arrowUpRight" /></span>
			</a>
			<div class="hero-title">
				<h1>
					<span class="type-mask"><span data-hero-line>Samuel</span></span>
					<span class="type-mask"><span data-hero-line>Ndubuisi<span class="hero-period">.</span></span></span>
				</h1>
				<div class="hero-actions">
					<a class="button hero-work" href="#work">Explore my work <Icon name="arrowDown" /></a>
					<a class="button hero-resume" href={profile.resume}>Résumé <Icon name="arrowUpRight" /></a>
				</div>
			</div>
			<p class="hero-location mono"><Icon name="pin" /> {profile.location}</p>
		</div>
	</header>

	<main id="main">
		<section class="frame work section-space" id="work" aria-labelledby="work-title">
			<div class="section-head" data-reveal-group>
				<h2 id="work-title" data-reveal>Selected work</h2>
				<p data-reveal>From browser navigation and voice coaching to infrared astronomy and mobile reading.</p>
			</div>
			<div class="project-grid">
				{#each featured as project}
					<article class={`project-card project-${project.id}`} data-reveal-group>
						<a class="project-media" data-project-frame data-tilt href={projectPath(project.id)} aria-label={`View ${project.title} project`}>
							<img src={project.image} alt={project.alt} width={project.imageSize?.[0] ?? 1000} height={project.imageSize?.[1] ?? 650} loading="lazy" decoding="async" />
							<span class="image-arrow"><Icon name="arrowUpRight" /></span>
						</a>
						<div class="card-caption" data-reveal>
							<div>
								<h3><a href={projectPath(project.id)}>{project.title}</a></h3>
								<p>{project.description}</p>
							</div>
							<span class="project-category mono">{project.category}</span>
						</div>
						<Pills items={project.stack} />
					</article>
				{/each}
			</div>
		</section>

		<Showcase />

		<section class="frame section-space" id="archive" aria-labelledby="archive-title">
			<div class="section-head" data-reveal-group>
				<h2 id="archive-title" data-reveal>More projects</h2>
				<a class="text-link" href={profile.github} data-reveal>All repositories <Icon name="arrowUpRight" /></a>
			</div>
			<div class="archive-list">
				{#each smallerProjects as project}
					<details>
						<summary><span>{project.title}</span><span class="summary-icon"><Icon name="plus" /></span></summary>
						<div class="archive-content">
							{#if project.image}<img src={project.image} alt={project.alt} loading="lazy" decoding="async" />{/if}
							<div>
								<p>{project.description}</p>
								<div class="inline-links">
									{#if project.live}<a class="text-link" href={project.live}>Open demo <Icon name="arrowUpRight" /></a>{/if}
									{#if project.source}<a class="text-link" href={project.source}>View source <Icon name="github" /></a>{/if}
								</div>
							</div>
						</div>
					</details>
				{/each}
			</div>
		</section>

		<section class="about section-space" id="about" aria-labelledby="about-title">
			<div class="frame">
				<div class="section-head" data-reveal-group>
					<h2 id="about-title" data-reveal>About me</h2>
					<a class="text-link" href={profile.resume} download data-reveal>Download résumé <Icon name="download" /></a>
				</div>
				<div class="about-layout">
					<div class="about-profile">
						<figure class="about-photo">
							<span aria-hidden="true" data-about-type>Akron</span>
							<img src="/media/samuel-about.webp" alt="Samuel Ndubuisi in graduation regalia holding a University of Akron diploma cover" loading="lazy" decoding="async" width="733" height="1100" />
						</figure>
						<p>I’m a software engineer in Greater Cleveland and a graduate student at the University of Akron. My work spans production inspection systems, web products, and cloud infrastructure.</p>
						<Pills items={['C++', 'C#', 'Python', 'TypeScript', 'PostgreSQL', 'AWS']} />
					</div>
					<div>
						<h3 class="small-heading">Experience</h3>
						<div class="experience">
							{#each experience as job, position}
								<details open={position === 0}>
									<summary>
										<span><strong>{job.role}</strong><span class="job-company">{job.company}</span></span>
										<span class="job-date mono">{job.dates}</span>
										<span class="summary-icon"><Icon name="plus" /></span>
									</summary>
									<div class="job-content">
										<ul>{#each job.items as item}<li>{item}</li>{/each}</ul>
										<Pills items={job.stack} />
									</div>
								</details>
							{/each}
						</div>
						<h3 class="small-heading education-heading">Education</h3>
						<div class="education">
							<strong>University of Akron</strong>
							<p>MS in Management, Business Analytics and Information Systems <span class="mono">2026 to present</span></p>
							<p>BS in Computer Information Systems, Software Development <span class="mono">2024</span></p>
						</div>
					</div>
				</div>
			</div>
		</section>
	</main>

	<footer id="contact" class="contact">
		<div class="frame contact-inner" data-reveal-group>
			<div data-reveal>
				<h2>Get in touch</h2>
				<a class="contact-email" href={`mailto:${profile.email}`}>{profile.email} <Icon name="arrowUpRight" /></a>
				<div class="contact-links">
					<a href={profile.github}><Icon name="github" /> GitHub</a>
					<a href={profile.linkedin}><Icon name="linkedin" /> LinkedIn</a>
					<a href={profile.resume}><Icon name="download" /> Résumé</a>
				</div>
			</div>
			<div data-reveal><ContactForm /></div>
		</div>
		<div class="frame footer-bar mono"><span>© {new Date().getFullYear()} Samuel Ndubuisi</span><a href="#top">Back to top <Icon name="arrowUp" /></a></div>
	</footer>
</div>
