<script lang="ts">
	let { status = 404 }: { status?: number } = $props();

	const missing = $derived(status === 404);
</script>

<svelte:head>
	<title>{status} — Samara</title>
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
	<link
		href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=JetBrains+Mono:wght@400;500;700&display=swap"
		rel="stylesheet"
	/>
</svelte:head>

<div class="miss">
	<p class="watermark" aria-hidden="true">samara</p>
	<div class="frame">
		<p class="kicker">§ {status} // {missing ? 'ARCHIVE MISS' : 'STATION FAULT'}</p>
		<h1>
			{#if missing}
				Not in the<br /><span>archive.</span>
			{:else}
				The station<br /><span>stopped.</span>
			{/if}
		</h1>
		<p class="lead">
			{#if missing}
				This path is not part of Samara.
			{:else}
				The request could not be completed.
			{/if}
		</p>
		<div class="actions">
			<a href="/" class="primary">Back to station</a>
			<a href="/app" class="secondary">Open editor</a>
		</div>
	</div>
</div>

<style>
	.miss {
		position: fixed;
		inset: 0;
		z-index: 40;
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 2rem;
		background: #0202f1;
		color: #ffffff;
		overflow: hidden;
	}

	.watermark {
		position: absolute;
		left: 50%;
		top: 50%;
		transform: translate(-50%, -54%);
		margin: 0;
		font-family: 'Cormorant Garamond', 'EB Garamond', Georgia, serif;
		font-weight: 300;
		font-size: clamp(8rem, 22vw, 18rem);
		line-height: 0.8;
		letter-spacing: -0.04em;
		color: rgba(255, 255, 255, 0.06);
		pointer-events: none;
		user-select: none;
		white-space: nowrap;
	}

	.frame {
		position: relative;
		max-width: 36rem;
	}

	.kicker {
		margin: 0 0 1.25rem;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.72rem;
		font-weight: 500;
		letter-spacing: 0.16em;
		text-transform: uppercase;
		color: rgba(255, 255, 255, 0.72);
	}

	h1 {
		margin: 0;
		font-family: 'Cormorant Garamond', 'EB Garamond', Georgia, serif;
		font-weight: 300;
		font-size: clamp(3.4rem, 2rem + 4vw, 5.4rem);
		line-height: 0.95;
		letter-spacing: -0.02em;
	}

	h1 span {
		font-style: italic;
	}

	.lead {
		margin: 1.4rem 0 0;
		max-width: 28rem;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.82rem;
		line-height: 1.6;
		letter-spacing: 0.02em;
		color: rgba(255, 255, 255, 0.78);
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.8rem;
		margin-top: 2rem;
	}

	.primary,
	.secondary {
		height: 46px;
		padding: 0 1.2rem;
		display: inline-flex;
		align-items: center;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.72rem;
		font-weight: 700;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		text-decoration: none;
	}

	.primary {
		background: #ffffff;
		color: #0202f1;
		box-shadow: 4px 4px 0 rgba(0, 0, 0, 0.35);
	}

	.primary:hover {
		background: #f4f4f6;
	}

	.secondary {
		border: 1px solid rgba(255, 255, 255, 0.45);
		background: rgba(255, 255, 255, 0.08);
		color: #ffffff;
	}

	.secondary:hover {
		background: rgba(255, 255, 255, 0.16);
	}
</style>
