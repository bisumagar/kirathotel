import gsap from 'gsap';
import { useEffect, useRef } from 'react';
import { MonogramIcon } from './Preloader';


const SLIDES = [
  'https://kirant.webxnepal.com/_next/image?url=%2Fimages%2Fhome%2Fhotel-front-view-6.webp&w=1920&q=75',
  'https://kirant.webxnepal.com/_next/image?url=%2Fimages%2Fhome%2Freception-1.webp&w=1920&q=75',
];

export default function Hero({ playEntrance }) {
  const slideRefs = useRef([]);
  const wordmarkRef = useRef(null);
  const cueRef = useRef(null);
  const eyebrowRef = useRef(null);

  // background crossfade loop
  useEffect(() => {
    const els = slideRefs.current;
    gsap.set(els, { autoAlpha: 0 });
    gsap.set(els[0], { autoAlpha: 1 });

    const tl = gsap.timeline({ repeat: -1, defaults: { duration: 1.6, ease: 'power2.inOut' } });
    els.forEach((_, i) => {
      const next = (i + 1) % els.length;
      tl.to(els[i], { autoAlpha: 0 }, `+=4`).to(els[next], { autoAlpha: 1 }, '<');
    });
    return () => tl.kill();
  }, []);

 
  useEffect(() => {
    if (!playEntrance) return;
    gsap.timeline()
      .fromTo(eyebrowRef.current, { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.7, ease: 'power3.out' })
      .fromTo(wordmarkRef.current, { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.9, ease: 'power3.out' }, '-=0.4')
      .fromTo(cueRef.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 }, '-=0.3');
  }, [playEntrance]);

  return (
    <section className="relative flex h-[100dvh] items-center justify-center overflow-hidden bg-ink">
      <div className="star-field absolute inset-0" />

      {SLIDES.map((src, i) => (
        <div
          key={src}
          ref={(el) => (slideRefs.current[i] = el)}
          className="absolute inset-0"
        >
          <img
            src={src}
            alt=""
            className="animate-kenburns h-full w-full object-cover"
            style={{ animationDuration: '16s' }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/20 to-ink" />
        </div>
      ))}

      <div className="relative z-10 flex flex-col items-center gap-5 px-6 text-center">
        <span ref={eyebrowRef} className="text-gold-1 opacity-0">
          <MonogramIcon className="h-9 w-9" />
        </span>
        <h1
          ref={wordmarkRef}
          className="font-display text-5xl tracking-wider-2 text-cream opacity-0 sm:text-6xl md:text-7xl"
        >
          KIRANT
        </h1>
      </div>

      <div
        ref={cueRef}
        className="absolute bottom-8 z-10 flex flex-col items-center gap-2 text-cream/70 opacity-0"
      >
        <div className="animate-scrollpulse">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
            <path d="M12 3 L20 9 L12 15 L4 9 Z" />
          </svg>
        </div>
        <span className="h-8 w-px bg-cream/30" />
        <span className="text-[10px] uppercase tracking-wider-2">Scroll Down</span>
      </div>
    </section>
  );
}
