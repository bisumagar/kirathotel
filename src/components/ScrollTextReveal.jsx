import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLayoutEffect, useRef } from 'react';

gsap.registerPlugin(ScrollTrigger);

/**
 * Splits `text` into words and scrubs their opacity/color in as the
 * user scrolls the section into and through the viewport — tie the
 * animation progress directly to scroll position rather than time.
 */
export default function ScrollTextReveal({ text, emphasize = [] }) {
  const containerRef = useRef(null);

  useLayoutEffect(() => {
    const words = containerRef.current.querySelectorAll('[data-word]');
    const ctx = gsap.context(() => {
      gsap.fromTo(
        words,
        { opacity: 0.25 },
        {
          opacity: 1,
          stagger: 0.04,
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 80%',
            end: 'bottom 55%',
            scrub: true,
          },
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const words = text.split(' ');
  // Build a whole-word lookup so "a" inside "exploration" can't false-match.
  const emphasizedWords = new Set(
    emphasize.flatMap((phrase) => phrase.toLowerCase().split(' '))
  );

  return (
    <p ref={containerRef} className="font-display text-2xl leading-relaxed sm:text-3xl md:text-4xl">
      {words.map((word, i) => {
        const clean = word.replace(/[.,]/g, '').toLowerCase();
        const isEmphasized = emphasizedWords.has(clean);
        return (
          <span
            key={`${word}-${i}`}
            data-word
            className={isEmphasized ? 'text-gold-1' : 'text-cream'}
          >
            {word}{' '}
          </span>
        );
      })}
    </p>
  );
}
