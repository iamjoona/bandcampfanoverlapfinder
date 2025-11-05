export interface Fan {
	username: string;
	profile_link: string;
}

export interface OverlappingFan {
	username: string;
	profile_link: string;
	urls: Set<string>;
	overlap_count: number;
	found_in: string[];
}

export interface AnalysisResult {
	overlapping_fans: OverlappingFan[];
	total_fans_analyzed: number;
}
