import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { animate, motionValue } from 'motion';

gsap.registerPlugin(ScrollTrigger);

export function enhancePortfolio(root) {
	const media = gsap.matchMedia(root);
	const probe = (selector) => root.querySelector(selector);

	media.add('(prefers-reduced-motion: no-preference)', () => {
		if (window.scrollY < 80) {
			gsap.timeline({ defaults: { ease: 'power3.out' } })
				.from('[data-hero-back]', { opacity: 0, y: 36, duration: .9 })
				.from('[data-hero-image]', { opacity: 0, y: 24, scale: .98, duration: .75 }, .12)
				.from('[data-hero-line]', { yPercent: 105, duration: .7, stagger: .08 }, .16)
				.from('[data-hero-card]', { opacity: 0, y: 15, duration: .5 }, .5);
		}

		gsap.to('[data-hero-back]', {
			yPercent: -24,
			ease: 'none',
			scrollTrigger: { trigger: '[data-hero]', start: 'top top', end: 'bottom top', scrub: true }
		});
		gsap.to('[data-hero-depth]', {
			yPercent: 8,
			ease: 'none',
			scrollTrigger: { trigger: '[data-hero]', start: 'top top', end: 'bottom top', scrub: true }
		});
		gsap.to('[data-about-type]', {
			yPercent: -28,
			ease: 'none',
			scrollTrigger: { trigger: '.about-photo', start: 'top bottom', end: 'bottom top', scrub: true }
		});

		for (const section of root.querySelectorAll('[data-reveal-group]')) {
			gsap.from(section.querySelectorAll('[data-reveal]'), {
				y: 26, opacity: .25, duration: .65, stagger: .075, ease: 'power3.out',
				scrollTrigger: { trigger: section, start: 'top 88%', once: true }
			});
		}

		for (const frame of root.querySelectorAll('[data-project-frame]')) {
			gsap.fromTo(frame, { y: 28, scale: .97 }, {
				y: 0, scale: 1, ease: 'none',
				scrollTrigger: { trigger: frame.parentElement, start: 'top 96%', end: 'top 52%', scrub: .45 }
			});
		}

		gsap.timeline({
			scrollTrigger: { trigger: '[data-showcase]', start: 'top 88%', end: 'top 13%', scrub: .65 }
		})
			.from('[data-showcase-type]', { xPercent: -12, opacity: .35, ease: 'none' }, 0)
			.from('[data-showcase-stage]', { y: 58, scale: .93, ease: 'none' }, .08)
			.from('[data-showcase-grid]', { yPercent: 18, opacity: 0, ease: 'none' }, 0);
		gsap.fromTo('[data-showcase-grid]', { yPercent: 0 }, {
			yPercent: -9, ease: 'none', immediateRender: false,
			scrollTrigger: { trigger: '[data-showcase]', start: 'top top', end: 'bottom top', scrub: true }
		});
	});

	media.add('(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)', () => {
		const hero = probe('[data-hero]');
		const portrait = probe('[data-hero-tilt]');
		const word = probe('[data-hero-word]');
		const x = gsap.quickTo(portrait, 'x', { duration: .42, ease: 'power3.out' });
		const y = gsap.quickTo(portrait, 'y', { duration: .42, ease: 'power3.out' });
		const rotation = gsap.quickTo(portrait, 'rotationY', { duration: .42, ease: 'power3.out' });
		const wordX = gsap.quickTo(word, 'x', { duration: .55, ease: 'power3.out' });
		const controller = new AbortController();
		const options = { passive: true, signal: controller.signal };

		hero.addEventListener('pointermove', (event) => {
			const box = hero.getBoundingClientRect();
			const offsetX = (event.clientX - box.left) / box.width - .5;
			const offsetY = (event.clientY - box.top) / box.height - .5;
			x(offsetX * 28);
			y(offsetY * 16);
			rotation(offsetX * 8);
			wordX(offsetX * -18);
		}, options);
		hero.addEventListener('pointerleave', () => { x(0); y(0); rotation(0); wordX(0); }, options);

		const cards = [...root.querySelectorAll('[data-tilt]')].map((card) => {
			const image = card.querySelector('img');
			const pitch = motionValue(0);
			const yaw = motionValue(0);
			const paint = () => {
				image.style.transform = `perspective(900px) rotateX(${pitch.get()}deg) rotateY(${yaw.get()}deg)`;
			};
			const offPitch = pitch.on('change', paint);
			const offYaw = yaw.on('change', paint);
			const spring = { type: 'spring', duration: .4, bounce: 0 };
			const move = (nextPitch, nextYaw) => {
				animate(pitch, nextPitch, spring);
				animate(yaw, nextYaw, spring);
			};
			card.addEventListener('pointermove', (event) => {
				const bounds = card.getBoundingClientRect();
				move(
					(0.5 - (event.clientY - bounds.top) / bounds.height) * 6,
					((event.clientX - bounds.left) / bounds.width - 0.5) * 8
				);
			}, options);
			card.addEventListener('pointerleave', () => move(0, 0), options);
			return () => {
				pitch.stop();
				yaw.stop();
				offPitch();
				offYaw();
				image.style.removeProperty('transform');
			};
		});
		return () => {
			controller.abort();
			cards.forEach((clean) => clean());
		};
	});

	return () => media.revert();
}
