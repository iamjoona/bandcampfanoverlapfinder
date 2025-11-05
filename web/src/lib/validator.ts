export class BandcampValidator {
	static isValidBandcampUrl(url: string): { valid: boolean; error?: string } {
		if (!url || typeof url !== 'string') {
			return { valid: false, error: 'No URL provided' };
		}

		if (!url.includes('bandcamp.com')) {
			return { valid: false, error: 'Invalid URL. Please enter a Bandcamp URL.' };
		}

		const albumOrTrackCheck = this.isAlbumOrTrack(url);
		if (!albumOrTrackCheck.valid) {
			return albumOrTrackCheck;
		}

		return { valid: true };
	}

	static isAlbumOrTrack(url: string): { valid: boolean; error?: string } {
		if (!url) {
			return { valid: false, error: 'No URL entered.' };
		}

		const urlParts = url.split('/');
		for (let i = 0; i < urlParts.length; i++) {
			const part = urlParts[i];
			if (part === 'album' || part === 'track') {
				if (i + 1 < urlParts.length && urlParts[i + 1].trim()) {
					return { valid: true };
				} else {
					return { valid: false, error: 'Invalid URL. Missing album/track name.' };
				}
			}
		}

		return { valid: false, error: 'Invalid URL. Please enter a Bandcamp URL to an album or a track.' };
	}

	static validateUrls(urls: string[]): { valid: boolean; errors: string[] } {
		if (!urls || urls.length < 2) {
			return { valid: false, errors: ['Please provide at least 2 URLs'] };
		}

		if (urls.length > 5) {
			return { valid: false, errors: ['Please provide no more than 5 URLs'] };
		}

		const errors: string[] = [];
		for (let i = 0; i < urls.length; i++) {
			const result = this.isValidBandcampUrl(urls[i]);
			if (!result.valid) {
				errors.push(`URL ${i + 1}: ${result.error}`);
			}
		}

		return {
			valid: errors.length === 0,
			errors
		};
	}
}
