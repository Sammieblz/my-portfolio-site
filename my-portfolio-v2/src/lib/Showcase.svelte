<script>
	import Icon from './Icon.svelte';
	import Pills from './Pills.svelte';
	import { experiments } from './portfolio.js';
	import { projectPath } from './site.js';

	let index = $state(0);
	let active = $derived(experiments[index]);

	function choose(next) {
		index = (next + experiments.length) % experiments.length;
	}

	function handleKeys(event) {
		if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
			event.preventDefault();
			choose(index + (event.key === 'ArrowRight' ? 1 : -1));
		}
	}
</script>

<section id="showcase" class="showcase" aria-labelledby="showcase-title" data-showcase>
	<div class="showcase-grid" aria-hidden="true" data-showcase-grid></div>
	<div class="frame showcase-inner">
		<div class="section-head showcase-head">
			<h2 id="showcase-title" data-showcase-type>Vision<br />playground</h2>
			<div>
				<p>Computer vision demos, simulation, and desktop software.</p>
				<a class="text-link" href="https://github.com/Sammieblz/VisionPlayground">
					Explore VisionPlayground <Icon name="arrowUpRight" />
				</a>
			</div>
		</div>

		<div class="showcase-stage" data-showcase-stage>
			<div class="showcase-toolbar">
				<span class="mono"><Icon name="terminal" /> Project demos</span>
				<div class="carousel-controls">
					<span class="mono counter" aria-hidden="true">{active.serial} / 0{experiments.length}</span>
					<button class="icon-button" type="button" aria-label="Previous demo" onkeydown={handleKeys} onclick={() => choose(index - 1)}><Icon name="arrowLeft" /></button>
					<button class="icon-button" type="button" aria-label="Next demo" onkeydown={handleKeys} onclick={() => choose(index + 1)}><Icon name="arrowRight" /></button>
				</div>
			</div>
			<div class="showcase-view">
				{#key active.id}
					<figure class="demo-image demo-enter"><img src={active.image} alt={active.alt} loading="lazy" decoding="async" /></figure>
					<div class="demo-copy demo-enter">
						<h3>{active.title}</h3>
						<p>{active.description}</p>
						<Pills items={active.stack} />
						<a class="text-link" href={projectPath(active.id)}>View project <Icon name="arrowUpRight" /></a>
					</div>
				{/key}
			</div>
			<p class="sr-only" aria-live="polite">{active.title}, demo {index + 1} of {experiments.length}</p>
			<div class="demo-index" role="group" aria-label="Choose a demo">
				{#each experiments as experiment, position}
					<button type="button" aria-pressed={index === position} onclick={() => choose(position)}>
						<span class="mono">{experiment.serial}</span> {experiment.title}
					</button>
				{/each}
			</div>
		</div>
	</div>
</section>
