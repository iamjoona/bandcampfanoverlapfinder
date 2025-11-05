import * as cheerio from 'cheerio';
import type { Fan } from './types';

export class BandcampScraper {
	async fetchUrl(url: string): Promise<string> {
		if (!url) {
			throw new Error('No URL provided.');
		}

		try {
			// Add https:// if not present
			if (!url.startsWith('https://') && !url.startsWith('http://')) {
				url = 'https://' + url;
			}

			// Strip possible parameters and whitespace
			url = url.split('?')[0].trim();

			const response = await fetch(url, {
				headers: {
					'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
				}
			});

			if (!response.ok) {
				throw new Error(`HTTP error! status: ${response.status}`);
			}

			return await response.text();
		} catch (error) {
			console.error(`Error fetching URL ${url}:`, error);
			throw error;
		}
	}

	parseFans(html: string): Fan[] {
		const $ = cheerio.load(html);
		const fanElements = $('.fan.pic');
		const fans: Fan[] = [];

		fanElements.each((_, element) => {
			const $element = $(element);
			const profile_link = $element.attr('href');
			const username = $element.find('.name').text().trim();

			if (profile_link && username) {
				fans.push({
					username,
					profile_link
				});
			}
		});

		return fans;
	}

	async getTrackFans(url: string): Promise<Fan[] | null> {
		try {
			const html = await this.fetchUrl(url);
			return this.parseFans(html);
		} catch (error) {
			console.error(`Failed to get fans for ${url}:`, error);
			return null;
		}
	}

	async processMultipleUrls(urls: string[]): Promise<Record<string, Fan[]>> {
		const results: Record<string, Fan[]> = {};

		// Process URLs in parallel
		const promises = urls.map(async (url) => {
			const fans = await this.getTrackFans(url);
			if (fans) {
				results[url] = fans;
			}
		});

		await Promise.all(promises);
		return results;
	}
}
