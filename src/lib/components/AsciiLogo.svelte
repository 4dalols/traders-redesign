<script lang="ts">
	import { onMount } from 'svelte';
	import { TRADERS_ART as ART, esc, handoff, randomGlyph, whenBooted } from '$lib/fx/ascii';
	import { reducedMotion } from '$lib/fx/actions';

	let wrap: HTMLDivElement;
	let pre: HTMLPreElement;
	let glowEl: HTMLPreElement;
	let fontSize = $state(16);
	let settled = $state(false);
	const WIDTH = Math.max(...ART.map((l) => l.length));
	const TEXT = ART.join('\n');
	const LH = 1.05;

	onMount(() => {
		const still = reducedMotion();
		let start = 0;
		let resolveAt: number[][] = [];
		let assembleEnd = 0;
		let raf = 0;
		let visible = true;
		let last = 0;
		let boot: Map<string, [string, string]> | null = null;

		const layoutGradient = () => {
			pre.style.backgroundImage = 'linear-gradient(#00dc82, #00dc82)';
		};

		const ro = new ResizeObserver(() => {
			fontSize = Math.min(20, wrap.clientWidth / (WIDTH * 0.62));
			requestAnimationFrame(layoutGradient);
		});
		ro.observe(wrap);

		/**
		 * Resolved characters are plain text, so they take the same shimmer gradient and glow
		 * as the settled logo; unresolved cells are opaque coloured glyphs drawn over it.
		 */
		const renderAssembly = (t: number) => {
			let out = '';
			let glow = '';
			ART.forEach((line, r) => {
				[...line].forEach((ch, c) => {
					if (ch === ' ') {
						out += ' ';
						glow += ' ';
						return;
					}
					if (t - start < resolveAt[r][c]) {
						glow += ' ';
						const cell = boot?.get(`${r},${c}`);
						if (cell) {
							if (t > start && Math.random() < (assembleEnd === Infinity ? 0.45 : 0.25)) cell[0] = randomGlyph();
							out += `<span style="color:${cell[1]}">${esc(cell[0])}</span>`;
						} else
							out +=
								Math.random() < 0.55 ? `<span style="color:#034c2e">${esc(randomGlyph())}</span>` : ' ';
					} else {
						out += ch;
						glow += ch;
					}
				});
				out += '\n';
				glow += '\n';
			});
			pre.innerHTML = out;
			glowEl.textContent = glow;
		};

		const settle = (t: number) => {
			pre.textContent = TEXT;
			glowEl.textContent = TEXT;
			settled = true;
		};

		const frame = (t: number) => {
			raf = requestAnimationFrame(frame);
			// held boot glyphs only flicker, so they need fewer frames than the resolve sweep
			const gap = assembleEnd === Infinity ? 66 : 33;
			if (!visible || t - last < gap) return;
			last = t;
			if (!settled) {
				if (t - start >= assembleEnd) {
					settle(t);
					return cancelAnimationFrame(raf);
				} else return renderAssembly(t);
			}
		};

		const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));

		let running = false;
		const run = () => {
			running = true;
			layoutGradient();
			io.observe(pre);
			raf = requestAnimationFrame(frame);
		};
		const plan = (from: number, gap: number, spread: number) => {
			resolveAt = ART.map((row) => [...row].map((_, c) => from + c * gap + Math.random() * spread));
			assembleEnd = Math.max(...resolveAt.flat()) + 50;
		};

		// boot dissolve hands over its glyphs in the logo cells, then asks for them to resolve
		handoff.begin = (cells) => {
			boot = cells;
			start = performance.now();
			resolveAt = ART.map((row) => [...row].map(() => Infinity));
			assembleEnd = Infinity;
			run();
			renderAssembly(start);
		};
		handoff.resolve = (instant) => {
			if (!boot) return;
			if (instant) plan(0, 0, 0);
			else plan(performance.now() - start, 12, 250);
		};

		whenBooted().then(() => {
			if (running) return;
			start = performance.now();
			if (still) {
				layoutGradient();
				return settle(start);
			}
			plan(0, 18, 600);
			run();
		});

		return () => {
			handoff.begin = handoff.resolve = undefined;
			cancelAnimationFrame(raf);
			ro.disconnect();
			io.disconnect();
		};
	});
</script>

<div bind:this={wrap} class="relative w-full" style="font-size: {fontSize}px">
	<pre bind:this={glowEl} class="ascii-logo glow" aria-hidden="true"></pre>
	<pre
		bind:this={pre}
		data-logo
		class="ascii-logo shimmer relative"
		style="min-height: {ART.length * LH}em"
		aria-hidden="true"></pre>
</div>

<style>
	.ascii-logo {
		font-family: ui-monospace, Menlo, Consolas, 'DejaVu Sans Mono', 'Courier New', monospace;
		line-height: 1.05;
		margin: 0;
	}
	.glow {
		position: absolute;
		inset: 0;
		color: transparent;
		text-shadow: 0 0 6px rgba(0, 220, 130, 0.15);
		pointer-events: none;
	}
	.shimmer {
		color: transparent;
		-webkit-background-clip: text;
		background-clip: text;
		background-origin: padding-box;
	}
</style>
