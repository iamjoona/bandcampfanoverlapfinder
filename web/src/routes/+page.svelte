<script lang="ts">
	import { onMount } from 'svelte';

	interface OverlappingFan {
		username: string;
		profile_link: string;
		overlap_count: number;
		found_in: string[];
	}

	interface AnalysisResponse {
		success: boolean;
		overlapping_fans: OverlappingFan[];
		total_fans_analyzed: number;
		urls_processed: number;
		error?: string;
		errors?: string[];
		message?: string;
	}

	let urls: string[] = ['', ''];
	let loading = false;
	let results: OverlappingFan[] | null = null;
	let error: string | null = null;
	let totalFansAnalyzed = 0;
	let urlsProcessed = 0;

	function addUrlField() {
		if (urls.length < 5) {
			urls = [...urls, ''];
		}
	}

	function removeUrlField(index: number) {
		if (urls.length > 2) {
			urls = urls.filter((_, i) => i !== index);
		}
	}

	async function analyzeUrls() {
		// Filter out empty URLs
		const validUrls = urls.filter((url) => url.trim() !== '');

		if (validUrls.length < 2) {
			error = 'Please provide at least 2 valid URLs';
			return;
		}

		loading = true;
		error = null;
		results = null;

		try {
			const response = await fetch('/api/analyze', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json'
				},
				body: JSON.stringify({ urls: validUrls })
			});

			const data: AnalysisResponse = await response.json();

			if (!response.ok) {
				if (data.errors) {
					error = data.errors.join('\n');
				} else if (data.message) {
					error = data.message;
				} else {
					error = data.error || 'An error occurred';
				}
				return;
			}

			results = data.overlapping_fans;
			totalFansAnalyzed = data.total_fans_analyzed;
			urlsProcessed = data.urls_processed;
		} catch (err) {
			error = err instanceof Error ? err.message : 'Failed to analyze URLs';
		} finally {
			loading = false;
		}
	}
</script>

<main>
	<div class="container">
		<header>
			<h1>🎵 Bandcamp Fan Overlap Finder</h1>
			<p class="subtitle">Discover shared fans across Bandcamp tracks and albums</p>
		</header>

		<div class="input-section">
			<h2>Enter Bandcamp URLs (2-5)</h2>
			<p class="help-text">
				Paste Bandcamp album or track URLs to find fans who support multiple releases
			</p>

			{#each urls as url, index}
				<div class="url-input-row">
					<input
						type="text"
						bind:value={urls[index]}
						placeholder="https://artist.bandcamp.com/album/album-name"
						disabled={loading}
					/>
					{#if urls.length > 2}
						<button
							class="remove-btn"
							on:click={() => removeUrlField(index)}
							disabled={loading}
							aria-label="Remove URL field"
						>
							×
						</button>
					{/if}
				</div>
			{/each}

			<div class="button-group">
				{#if urls.length < 5}
					<button class="secondary-btn" on:click={addUrlField} disabled={loading}>
						+ Add URL
					</button>
				{/if}
				<button class="primary-btn" on:click={analyzeUrls} disabled={loading}>
					{loading ? 'Analyzing...' : 'Find Overlapping Fans'}
				</button>
			</div>
		</div>

		{#if error}
			<div class="error-box">
				<strong>Error:</strong>
				<pre>{error}</pre>
			</div>
		{/if}

		{#if loading}
			<div class="loading">
				<div class="spinner"></div>
				<p>Scraping Bandcamp pages and analyzing fans...</p>
			</div>
		{/if}

		{#if results !== null}
			<div class="results-section">
				<h2>Results</h2>
				<div class="stats">
					<div class="stat">
						<span class="stat-value">{results.length}</span>
						<span class="stat-label">Overlapping Fans</span>
					</div>
					<div class="stat">
						<span class="stat-value">{totalFansAnalyzed}</span>
						<span class="stat-label">Total Fans Analyzed</span>
					</div>
					<div class="stat">
						<span class="stat-value">{urlsProcessed}</span>
						<span class="stat-label">URLs Processed</span>
					</div>
				</div>

				{#if results.length === 0}
					<div class="no-results">
						<p>No overlapping fans found. Try different tracks or albums!</p>
					</div>
				{:else}
					<div class="fans-list">
						{#each results as fan}
							<div class="fan-card">
								<div class="fan-header">
									<a href={fan.profile_link} target="_blank" rel="noopener noreferrer">
										<strong>{fan.username}</strong>
									</a>
									<span class="overlap-badge">{fan.overlap_count} tracks</span>
								</div>
								<div class="fan-details">
									<p class="found-in-label">Found in:</p>
									<ul>
										{#each fan.found_in as url}
											<li><a href={url} target="_blank" rel="noopener noreferrer">{url}</a></li>
										{/each}
									</ul>
								</div>
							</div>
						{/each}
					</div>
				{/if}
			</div>
		{/if}
	</div>
</main>

<style>
	:global(body) {
		margin: 0;
		padding: 0;
		font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell,
			sans-serif;
		background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
		min-height: 100vh;
	}

	main {
		padding: 2rem 1rem;
		min-height: 100vh;
	}

	.container {
		max-width: 900px;
		margin: 0 auto;
	}

	header {
		text-align: center;
		color: white;
		margin-bottom: 2rem;
	}

	h1 {
		font-size: 2.5rem;
		margin: 0 0 0.5rem 0;
		text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
	}

	.subtitle {
		font-size: 1.1rem;
		opacity: 0.9;
		margin: 0;
	}

	.input-section {
		background: white;
		padding: 2rem;
		border-radius: 12px;
		box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
		margin-bottom: 2rem;
	}

	.input-section h2 {
		margin-top: 0;
		color: #333;
	}

	.help-text {
		color: #666;
		margin-bottom: 1.5rem;
	}

	.url-input-row {
		display: flex;
		gap: 0.5rem;
		margin-bottom: 1rem;
	}

	input[type='text'] {
		flex: 1;
		padding: 0.75rem;
		border: 2px solid #e0e0e0;
		border-radius: 8px;
		font-size: 1rem;
		transition: border-color 0.2s;
	}

	input[type='text']:focus {
		outline: none;
		border-color: #667eea;
	}

	input[type='text']:disabled {
		background: #f5f5f5;
		cursor: not-allowed;
	}

	.remove-btn {
		background: #ff4444;
		color: white;
		border: none;
		border-radius: 8px;
		width: 40px;
		font-size: 1.5rem;
		cursor: pointer;
		transition: background 0.2s;
	}

	.remove-btn:hover:not(:disabled) {
		background: #cc0000;
	}

	.button-group {
		display: flex;
		gap: 1rem;
		margin-top: 1.5rem;
	}

	button {
		padding: 0.75rem 1.5rem;
		border: none;
		border-radius: 8px;
		font-size: 1rem;
		font-weight: 600;
		cursor: pointer;
		transition: all 0.2s;
	}

	button:disabled {
		cursor: not-allowed;
		opacity: 0.6;
	}

	.primary-btn {
		background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
		color: white;
		flex: 1;
	}

	.primary-btn:hover:not(:disabled) {
		transform: translateY(-2px);
		box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
	}

	.secondary-btn {
		background: #f0f0f0;
		color: #333;
	}

	.secondary-btn:hover:not(:disabled) {
		background: #e0e0e0;
	}

	.error-box {
		background: #fee;
		border: 2px solid #fcc;
		color: #c00;
		padding: 1rem;
		border-radius: 8px;
		margin-bottom: 2rem;
	}

	.error-box pre {
		margin: 0.5rem 0 0 0;
		white-space: pre-wrap;
		font-family: inherit;
	}

	.loading {
		text-align: center;
		padding: 3rem;
		background: white;
		border-radius: 12px;
		box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
	}

	.spinner {
		width: 50px;
		height: 50px;
		border: 4px solid #f3f3f3;
		border-top: 4px solid #667eea;
		border-radius: 50%;
		animation: spin 1s linear infinite;
		margin: 0 auto 1rem auto;
	}

	@keyframes spin {
		0% {
			transform: rotate(0deg);
		}
		100% {
			transform: rotate(360deg);
		}
	}

	.results-section {
		background: white;
		padding: 2rem;
		border-radius: 12px;
		box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
	}

	.results-section h2 {
		margin-top: 0;
		color: #333;
	}

	.stats {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
		gap: 1rem;
		margin-bottom: 2rem;
	}

	.stat {
		background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
		color: white;
		padding: 1rem;
		border-radius: 8px;
		text-align: center;
	}

	.stat-value {
		display: block;
		font-size: 2rem;
		font-weight: bold;
	}

	.stat-label {
		display: block;
		font-size: 0.9rem;
		opacity: 0.9;
	}

	.no-results {
		text-align: center;
		padding: 2rem;
		color: #666;
	}

	.fans-list {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.fan-card {
		border: 2px solid #e0e0e0;
		border-radius: 8px;
		padding: 1.5rem;
		transition: all 0.2s;
	}

	.fan-card:hover {
		border-color: #667eea;
		box-shadow: 0 4px 12px rgba(102, 126, 234, 0.1);
	}

	.fan-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 1rem;
	}

	.fan-header a {
		color: #667eea;
		text-decoration: none;
		font-size: 1.2rem;
	}

	.fan-header a:hover {
		text-decoration: underline;
	}

	.overlap-badge {
		background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
		color: white;
		padding: 0.25rem 0.75rem;
		border-radius: 20px;
		font-size: 0.9rem;
		font-weight: 600;
	}

	.fan-details {
		color: #666;
	}

	.found-in-label {
		font-weight: 600;
		margin-bottom: 0.5rem;
		color: #333;
	}

	.fan-details ul {
		margin: 0;
		padding-left: 1.5rem;
	}

	.fan-details li {
		margin-bottom: 0.5rem;
		word-break: break-all;
	}

	.fan-details a {
		color: #667eea;
		text-decoration: none;
	}

	.fan-details a:hover {
		text-decoration: underline;
	}

	@media (max-width: 600px) {
		h1 {
			font-size: 1.8rem;
		}

		.input-section {
			padding: 1.5rem;
		}

		.button-group {
			flex-direction: column;
		}

		.stats {
			grid-template-columns: 1fr;
		}
	}
</style>
