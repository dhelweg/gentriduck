<script>
	import '@evidence-dev/tailwind/fonts.css';
	import '../app.css';
	import { onMount } from 'svelte';
	import { EvidenceDefaultLayout } from '@evidence-dev/core-components';
	export let data;

	// #373: markdown tables (`<table class="markdown">`, Tailwind `min-w-full`) were clipped at phone
	// width because <main> is `overflow-x-hidden`. Wrap each one in a horizontal scroll container.
	// The <table> itself is left untouched (no `display: block`), so its table semantics for screen
	// readers and its full-width/`min-width: 100%` rendering on wide screens are unchanged.
	//
	// This is done after hydration rather than at compile time: Evidence's markdown pipeline has no
	// extension point for it (a `svelte.config.js` preprocessor is dropped from the client build by
	// Evidence's config loader), and the static `data-svelte-h` table nodes are never re-rendered, so
	// moving them into a wrapper is safe. Pages are prerendered without the wrapper; it is added on
	// load and again whenever client-side navigation renders a new article.
	//
	// Maintenance notes (#373 review):
	// - Everything except this script and the style block at the bottom is a verbatim copy of
	//   Evidence 40.1.8's stock layout (node_modules/@evidence-dev/evidence/template/src/pages/+layout.svelte). When
	//   bumping @evidence-dev/evidence, diff this file against the new stock template.
	// - Do not put a markdown table directly after a Svelte {#if}/{#each}/{#await} block: Svelte uses
	//   the next sibling as that block's anchor, and moving the table would break it. Put a paragraph
	//   between them.
	const WRAPPER = 'md-table-scroll';

	function wrapMarkdownTables() {
		for (const table of document.querySelectorAll('main table.markdown')) {
			if (table.parentElement?.classList.contains(WRAPPER)) continue;
			const wrapper = document.createElement('div');
			wrapper.className = WRAPPER;
			table.replaceWith(wrapper);
			wrapper.append(table);
		}
	}

	onMount(() => {
		wrapMarkdownTables();
		const main = document.querySelector('main');
		if (!main) return;
		const observer = new MutationObserver(wrapMarkdownTables);
		observer.observe(main, { childList: true, subtree: true });
		return () => observer.disconnect();
	});
</script>

<EvidenceDefaultLayout {data}>
	<slot slot="content" />
</EvidenceDefaultLayout>

<style>
	/* The wrapper takes over the table's vertical margin (`my-5` = 1.25rem) so spacing to neighbouring
	   blocks collapses exactly as before; an overflow container would otherwise stack both margins. */
	:global(.md-table-scroll) {
		overflow-x: auto;
		margin-block: 1.25rem;
	}
	:global(.md-table-scroll > table.markdown) {
		margin-block: 0;
	}
</style>
