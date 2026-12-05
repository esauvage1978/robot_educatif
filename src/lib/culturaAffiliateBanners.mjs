/** Créas affiliées Cultura FR (Awin mid 113876, éditeur 3126073). */

/** Noël jusqu'au 24/12/2026 inclus ; jeux & loisirs à partir du 25/12/2026 (date civile locale). */

export const CULTURA_NOEL_BANNERS = {
	leaderboard: {
		href: 'https://www.awin1.com/cread.php?s=5001819&v=113876&q=515246&r=3126073',
		src: 'https://a1.awin1.com/ads/awin/113876/imgaffiliation_728x90_noel_2026_im_1-1796053736291.jpg',
		width: 728,
		height: 90,
	},
	rectangle: {
		href: 'https://www.awin1.com/cread.php?s=3893347&v=113876&q=515246&r=3126073',
		src: 'https://a1.awin1.com/ads/awin/113876/imgaffiliation_300x250_noel_2026_livre_2-1796053672368.jpg',
		width: 300,
		height: 250,
	},
	skyscraper: {
		href: 'https://www.awin1.com/cread.php?s=5001818&v=113876&q=515246&r=3126073',
		src: 'https://a1.awin1.com/ads/awin/113876/imgaffiliation_300x600_noel_2026_im_1-1796053771974.jpg',
		width: 300,
		height: 600,
	},
};

export const CULTURA_LUDO_BANNERS = {
	square: {
		href: 'https://www.awin1.com/cread.php?s=3888572&v=113876&q=512457&r=3126073',
		src: 'https://a1.awin1.com/ads/awin/113876/imgacquisition_ludo_250x250-1745420661729.jpg',
		width: 250,
		height: 250,
	},
	mobileLeader: {
		href: 'https://www.awin1.com/cread.php?s=3888576&v=113876&q=512457&r=3126073',
		src: 'https://a1.awin1.com/ads/awin/113876/imgacquisition_ludo_320x50-1745420726355.jpg',
		width: 320,
		height: 50,
	},
};

/** @returns {'noel' | 'ludo'} */
export function culturaDefaultSeason(now = new Date()) {
	const y = now.getFullYear();
	const m = now.getMonth();
	const d = now.getDate();
	if (y < 2026) return 'noel';
	if (y > 2026) return 'ludo';
	if (m < 11) return 'noel';
	if (m > 11) return 'ludo';
	return d < 25 ? 'noel' : 'ludo';
}

export const CULTURA_BANNER_ALT = 'Cultura – idées cadeaux';
export const CULTURA_DISCLOSURE = 'Lien affilié';