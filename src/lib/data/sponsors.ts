export interface Sponsor {
	name: string;
	logo: string;
	url: string;
	tier: 'diamond' | 'platinum' | 'gold' | 'silver' | 'bronze';
	/** Use full card area for logos with extra canvas padding in the file */
	logoFill?: boolean;
	/** Scale logo within its tile (e.g. 0.9 = 10% smaller) */
	logoScale?: number;
}

export const sponsors: Sponsor[] = [
	// Diamond
	{ name: 'Citadel', logo: 'citadel.png', url: 'https://citadel.com', tier: 'diamond' },
	{ name: 'Jane Street', logo: 'janestreet.png', url: 'https://www.janestreet.com/', tier: 'diamond' },
	{ name: 'Jump Trading', logo: 'jump.png', url: 'https://www.jumptrading.com/', tier: 'diamond' },
	{ name: 'Susquehanna', logo: 'sig.png', url: 'https://sig.com/', tier: 'diamond' },
	// Platinum
	{ name: 'Hudson River Trading', logo: 'hrt.png', url: 'https://www.hudsonrivertrading.com/', tier: 'platinum' },
	{ name: 'Optiver', logo: 'optiver.svg', url: 'https://optiver.com/', tier: 'platinum' },
	{ name: 'Seven Research', logo: 'seven_research.svg', url: 'https://www.sevenresearch.com/', tier: 'platinum' },
	// Gold
	{ name: 'DRW', logo: 'drw.png', url: 'https://drw.com', tier: 'gold' },
	{ name: 'Five Rings', logo: 'fiverings.png', url: 'https://fiverings.com', tier: 'gold' },
	{ name: 'Old Mission Capital', logo: 'omc.png', url: 'https://www.oldmissioncapital.com/', tier: 'gold' },
	{ name: 'D.E. Shaw', logo: 'deshaw.png', url: 'https://www.deshaw.com/', tier: 'gold' },
	{ name: 'Walleye Capital', logo: 'walleye.png', url: 'https://walleyecapital.com/', tier: 'gold' },
	{
		name: 'Wintermute',
		logo: 'wintermute.png',
		url: 'https://www.wintermute.com/',
		tier: 'gold',
		logoFill: true,
		logoScale: 0.85
	},
	// Silver
	{
		name: 'Freestone Grove',
		logo: 'freestone_grove.svg',
		url: 'https://fgrovep.com/',
		tier: 'silver'
	},
	{ name: 'Tower Research', logo: 'tower.png', url: 'https://tower-research.com/', tier: 'silver' },
	// Bronze
	{ name: 'Ansatz Trading', logo: 'ansatz.png', url: 'https://ansatz.capital/', tier: 'bronze' },
	{ name: 'Two Sigma', logo: 'two_sigma.png', url: 'https://www.twosigma.com/', tier: 'bronze' },
	{
		name: 'Sunrise Futures',
		logo: 'sunrise_futures.png',
		url: 'https://www.sunrisefutures.com/',
		tier: 'bronze',
		logoFill: true
	}
];

export const tiers = ['diamond', 'platinum', 'gold', 'silver', 'bronze'] as const;

export const tierLabels: Record<(typeof tiers)[number], string> = {
	diamond: 'Diamond',
	platinum: 'Platinum',
	gold: 'Gold',
	silver: 'Silver',
	bronze: 'Bronze'
};

export function getSponsorsByTier(tier: Sponsor['tier']): Sponsor[] {
	return sponsors
		.filter((s) => s.tier === tier)
		.sort((a, b) => a.name.localeCompare(b.name, 'en', { sensitivity: 'base', ignorePunctuation: true }));
}
