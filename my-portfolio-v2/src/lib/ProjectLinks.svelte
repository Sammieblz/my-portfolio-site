<script>
	import Icon from './Icon.svelte';
	let { project } = $props();
</script>

<div class="project-links">
	{#if project.live}
		<a class="button button-primary" href={project.live}>
			{project.liveLabel ?? 'Open project'} <Icon name="arrowUpRight" />
		</a>
	{/if}
	<a class="button button-outline" href={project.source}><Icon name="github" /> View source</a>
</div>
