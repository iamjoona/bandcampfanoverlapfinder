import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { BandcampValidator } from '$lib/validator';
import { BandcampScraper } from '$lib/scraper';
import { FanAnalyzer } from '$lib/analyzer';

export const POST: RequestHandler = async ({ request }) => {
	try {
		const { urls } = await request.json();

		// Validate input
		if (!urls || !Array.isArray(urls)) {
			return json({ error: 'Invalid input: urls array is required' }, { status: 400 });
		}

		// Validate URLs
		const validation = BandcampValidator.validateUrls(urls);
		if (!validation.valid) {
			return json({ error: 'Validation failed', errors: validation.errors }, { status: 400 });
		}

		// Scrape fans from URLs
		const scraper = new BandcampScraper();
		const urlAndFans = await scraper.processMultipleUrls(urls);

		// Check if we got data from at least 2 URLs
		const validUrls = Object.keys(urlAndFans);
		if (validUrls.length < 2) {
			return json(
				{
					error: 'Failed to fetch data from enough URLs',
					message: 'At least 2 URLs must return valid data'
				},
				{ status: 400 }
			);
		}

		// Calculate total fans analyzed
		const totalFansAnalyzed = Object.values(urlAndFans).reduce(
			(sum, fans) => sum + fans.length,
			0
		);

		// Analyze overlaps
		const analyzer = new FanAnalyzer();
		const overlappingFans = analyzer.findOverlappingFans(urlAndFans);

		// Convert Set to Array for JSON serialization
		const serializedFans = overlappingFans.map((fan) => ({
			username: fan.username,
			profile_link: fan.profile_link,
			overlap_count: fan.overlap_count,
			found_in: fan.found_in
		}));

		return json({
			success: true,
			overlapping_fans: serializedFans,
			total_fans_analyzed: totalFansAnalyzed,
			urls_processed: validUrls.length
		});
	} catch (error) {
		console.error('Error in analyze endpoint:', error);
		return json(
			{
				error: 'Internal server error',
				message: error instanceof Error ? error.message : 'Unknown error'
			},
			{ status: 500 }
		);
	}
};
