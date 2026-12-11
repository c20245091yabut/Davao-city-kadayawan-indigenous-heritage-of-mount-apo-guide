import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const motion = gsap.matchMedia();
motion.add(
	{
		reduceMotion: '(prefers-reduced-motion: reduce)',
		desktop: '(min-width: 900px)',
	},
	(context) => {
		const { reduceMotion, desktop } = context.conditions;
		if (reduceMotion || !desktop) return;

		document.documentElement.classList.add('js-motion');

		const heroTitle = document.querySelector('.hero h1');
		if (heroTitle) {
			gsap.fromTo(
				'.hero .hero-content > *',
				{ y: 28, opacity: 0 },
				{
					y: 0,
					opacity: 1,
					duration: 0.85,
					stagger: 0.12,
					ease: 'power3.out',
					delay: 0.12,
				},
			);
		}

		const pageTitle = document.querySelector('.page-hero-content');
		if (pageTitle) {
			gsap.fromTo(
				pageTitle.children,
				{ y: 22, opacity: 0 },
				{ y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: 'power2.out' },
			);
		}

		gsap.utils.toArray('.reveal').forEach((element) => {
			gsap.to(element, {
				y: 0,
				opacity: 1,
				duration: 0.7,
				ease: 'power2.out',
				scrollTrigger: {
					trigger: element,
					start: 'top 88%',
					once: true,
				},
			});
		});

		gsap.to('.scroll-progress', {
			scaleX: 1,
			ease: 'none',
			scrollTrigger: {
				trigger: document.documentElement,
				start: 'top top',
				end: 'bottom bottom',
				scrub: 0.25,
			},
		});

		return () => document.documentElement.classList.remove('js-motion');
	},
);
