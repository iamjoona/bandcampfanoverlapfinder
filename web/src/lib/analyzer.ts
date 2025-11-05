import type { Fan, OverlappingFan } from './types';

export class FanAnalyzer {
	findOverlappingFans(urlAndFans: Record<string, Fan[]>): OverlappingFan[] {
		const minOverlap = 2;
		const fanData: Record<string, { urls: Set<string>; profile_link: string }> = {};

		// Count the number of times each fan appears
		for (const [url, fans] of Object.entries(urlAndFans)) {
			for (const fan of fans) {
				const username = fan.username;

				if (!(username in fanData)) {
					fanData[username] = {
						urls: new Set(),
						profile_link: fan.profile_link
					};
				}
				fanData[username].urls.add(url);
			}
		}

		// Filter out fans that don't meet the minimum overlap
		const overlappingFans: OverlappingFan[] = [];
		for (const [username, data] of Object.entries(fanData)) {
			if (data.urls.size >= minOverlap) {
				overlappingFans.push({
					username,
					profile_link: data.profile_link,
					urls: data.urls,
					overlap_count: data.urls.size,
					found_in: Array.from(data.urls).sort()
				});
			}
		}

		// Sort by overlap count (descending)
		return overlappingFans.sort((a, b) => b.overlap_count - a.overlap_count);
	}
}
