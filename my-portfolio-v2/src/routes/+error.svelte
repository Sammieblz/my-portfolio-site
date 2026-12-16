<script>
	import { page } from '$app/state';
	import Icon from '#lib/Icon.svelte';
</script>

<svelte:head>
	<title>{page.status} | Samuel Ndubuisi</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<main class="frame section-space">
	<h1>{page.status === 404 ? 'Page not found' : 'Something went wrong'}</h1>
	<a class="text-link" href="/"><Icon name="arrowLeft" /> Back to portfolio</a>
</main>
