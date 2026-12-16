<script>
	let { items } = $props();
</script>

<ul class="pills" aria-label="Technologies">
	{#each items as item}
		<li>{item}</li>
	{/each}
</ul>
