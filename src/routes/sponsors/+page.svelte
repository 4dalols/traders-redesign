<script lang="ts">
	import ContactCTA from '$lib/components/ContactCTA.svelte';
	import { tiers, tierLabels, getSponsorsByTier } from '$lib/data/sponsors';
	import type { Sponsor } from '$lib/data/sponsors';

	const sponsorLogos = import.meta.glob('$lib/assets/sponsors/*.{png,svg,jpg}', {
		eager: true,
		import: 'default'
	}) as Record<string, string>;

	function getSponsorLogo(filename: string): string {
		const key = `/src/lib/assets/sponsors/${filename}`;
		return sponsorLogos[key] || '';
	}

	const tierStyles: Record<
		string,
		{
			badge: string;
			badgeIcon: string;
			logoSize: string;
			grid: string;
			lineColor: string;
			accentColor: string;
			borderHover: string;
			padding: string;
		}
	> = {
	diamond: {
		badge: 'text-green-electric border-green-electric/25 bg-green-electric/[0.06]',
		badgeIcon: '◆',
		logoSize: 'h-16 md:h-20',
		grid: 'grid-cols-2',
		lineColor: 'from-green-electric/30',
		accentColor: 'green-electric',
		borderHover: 'hover:border-green-electric/30',
		padding: 'p-4 md:p-6'
	},
	platinum: {
		badge: 'text-zinc-100 border-zinc-200/25 bg-zinc-200/[0.06]',
		badgeIcon: '⬡',
		logoSize: 'h-12 md:h-16',
		grid: 'grid-cols-2 md:grid-cols-3',
		lineColor: 'from-zinc-200/25',
		accentColor: 'zinc-200',
		borderHover: 'hover:border-zinc-200/30',
		padding: 'p-4 md:p-6'
	},
	gold: {
		badge: 'text-zinc-300 border-zinc-300/25 bg-zinc-300/[0.06]',
		badgeIcon: '●',
		logoSize: 'h-10 md:h-14',
		grid: 'grid-cols-2 md:grid-cols-3',
		lineColor: 'from-zinc-300/20',
		accentColor: 'zinc-300',
		borderHover: 'hover:border-zinc-300/30',
		padding: 'p-3 md:p-4'
	},
	silver: {
		badge: 'text-zinc-400 border-zinc-400/20 bg-zinc-400/[0.04]',
		badgeIcon: '○',
		logoSize: 'h-8 md:h-12',
		grid: 'grid-cols-2 md:grid-cols-4',
		lineColor: 'from-zinc-400/15',
		accentColor: 'zinc-400',
		borderHover: 'hover:border-zinc-400/25',
		padding: 'p-3 md:p-4'
	},
	bronze: {
		badge: 'text-zinc-500/90 border-zinc-500/20 bg-zinc-500/[0.05]',
		badgeIcon: '▪',
		logoSize: 'h-8 md:h-12',
		grid: 'grid-cols-2 md:grid-cols-4',
		lineColor: 'from-zinc-500/15',
		accentColor: 'zinc-500',
		borderHover: 'hover:border-zinc-500/25',
		padding: 'p-3 md:p-4'
	}
	};

	function fadeIn(node: HTMLElement) {
		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						node.classList.add('in-view');
						observer.unobserve(node);
					}
				});
			},
			{ threshold: 0.1 }
		);
		observer.observe(node);
		return { destroy() { observer.disconnect(); } };
	}
</script>

<svelte:head>
	<title>Sponsors — Traders@MIT</title>
</svelte:head>

<div class="mx-auto max-w-[90rem] px-6 md:px-12 py-16 md:py-24">
	<!-- Page Header -->
	<div class="relative mb-20 md:mb-28">
		<!-- Decorative background text -->
		<span
			class="absolute -top-4 -left-2 md:-top-10 md:-left-4 font-display text-[5rem] md:text-[9rem] lg:text-[12rem] font-[800] leading-none text-stroke text-zinc-800/[0.06] select-none pointer-events-none tracking-tighter"
		>
			SPONSORS
		</span>

		<div class="relative pt-8 md:pt-14">
			<h1 class="font-display text-5xl md:text-7xl lg:text-8xl font-[800] tracking-[-0.03em] text-zinc-50">
				Sponsors
			</h1>
			<div class="mt-5 h-[3px] w-20 bg-gradient-to-r from-green-electric to-mono-light"></div>
			<p class="mt-8 max-w-2xl text-lg md:text-xl leading-relaxed text-zinc-300 font-light">
				Our sponsors are essential to making the competition and our events possible. We are
				grateful for their continued support.
			</p>
			<p class="mt-3 font-mono text-xs tracking-[0.2em] uppercase text-zinc-500">
				2026-27 season
			</p>
		</div>
	</div>

	<!-- Sponsor Tiers -->
	<div class="space-y-16">
		{#each tiers as tier}
			{@const tierSponsors = getSponsorsByTier(tier)}
			{#if tierSponsors.length > 0}
				<section class="fade-in-section" use:fadeIn>
					<!-- Tier Label -->
					<div class="mb-8 flex items-center gap-4">
						<span
							class="inline-flex items-center gap-2 border px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.2em] {tierStyles[tier].badge}"
						>
							<span class="text-xs">{tierStyles[tier].badgeIcon}</span>
							{tierLabels[tier]}
						</span>
						<div class="h-[1px] flex-1 bg-gradient-to-r {tierStyles[tier].lineColor} to-transparent"></div>
					</div>

					<!-- Sponsor Grid -->
					<div class="grid gap-4 {tierStyles[tier].grid}">
						{#each tierSponsors as sponsor}
							<a
								href={sponsor.url}
								target="_blank"
								rel="noopener noreferrer"
								class="group flex items-center justify-center bg-zinc-300 {tierStyles[tier].padding} border border-zinc-200/10 transition-all duration-300 {tierStyles[tier].borderHover} hover:bg-zinc-200 {sponsor.logoFill
									? 'min-h-[4.5rem] md:min-h-[5.5rem]'
									: ''}"
								title={sponsor.name}
							>
								<div
									class="flex max-w-full items-center justify-center transition-transform duration-300 group-hover:scale-105"
									style={sponsor.logoScale != null
										? `transform: scale(${sponsor.logoScale})`
										: undefined}
								>
									<img
										src={getSponsorLogo(sponsor.logo)}
										loading="lazy"
										decoding="async"
										alt={sponsor.name}
										class="mix-blend-multiply {sponsor.logoFill
											? 'h-12 w-full max-w-full object-contain md:h-16'
											: `${tierStyles[tier].logoSize} w-auto max-w-full object-contain`}"
									/>
								</div>
							</a>
						{/each}
					</div>
				</section>
			{/if}
		{/each}
	</div>

	<!-- Contact -->
	<div class="mt-24 md:mt-32 fade-in-section" use:fadeIn>
		<ContactCTA title="Interested in Sponsoring?" text="Learn more about sponsorship opportunities by reaching out to us." email="traders-sponsorships@mit.edu" />
	</div>
</div>
