import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLayoutEffect, useRef } from 'react';

gsap.registerPlugin(ScrollTrigger);

const LINKS = ['Home', 'About', 'Rooms & Suites', 'Wellness & Spa', 'Dining', 'History', 'Gallery', 'Contact'];

export default function Footer() {
  const wordmarkRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        wordmarkRef.current,
        { opacity: 0, scale: 0.92 },
        {
          opacity: 1,
          scale: 1,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: wordmarkRef.current, start: 'top 90%' },
        }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <footer className="bg-ink px-6 pt-20 text-cream md:px-16">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-10 border-b border-white/10 pb-12 md:flex-row">
          <div>
            <h4 className="font-display text-2xl text-gold-1">See how we can help your stay.</h4>
            <p className="mt-2 text-sm text-cream/60">Get in touch today.</p>
            <a
              href="/contact"
              className="mt-6 inline-block border border-gold-2 px-6 py-3 text-xs uppercase tracking-wider-2 text-gold-1 transition hover:bg-gold-2 hover:text-ink"
            >
              Contact Us
            </a>
          </div>

          <nav className="grid grid-cols-2 gap-x-10 gap-y-2 text-sm text-cream/60 sm:grid-cols-4">
            {LINKS.map((l) => (
              <a key={l} href="#" className="transition hover:text-gold-1">
                {l}
              </a>
            ))}
          </nav>

          <div className="text-sm text-cream/60">
            <p>Nuwakot, Nepal</p>
            <p className="mt-1">+977 9876543210</p>
          </div>
        </div>

        <p
          ref={wordmarkRef}
          className="select-none py-6 text-center font-display text-[18vw] leading-none text-gold-gradient opacity-0 sm:text-[14vw] md:text-[11vw]"
        >
          KIRANT
        </p>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 py-6 text-xs text-cream/40 sm:flex-row">
          <span>© {new Date().getFullYear()} Kirant. All rights reserved.</span>
          <span>Designed &amp; Developed by Bishal</span>
        </div>
      </div>
    </footer>
  );
}
