import gsap from 'gsap';
import { useEffect, useRef, useState } from 'react';

/**
 * Preloader
 * - Counts 0 -> 100 (eased, not linear, so it feels alive not robotic)
 * - Monogram breathes while counting
 * - On complete: counter fades, two panels wipe apart (like doors opening),
 *   revealing the hero underneath. Calls onFinish() so the parent can
 *   fire the hero's entrance timeline in sync.
 */
export default function Preloader({ onFinish }) {
  const [progress, setProgress] = useState(0);
  const rootRef = useRef(null);
  const panelLRef = useRef(null);
  const panelRRef = useRef(null);
  const markRef = useRef(null);
  const countRef = useRef(null);

  useEffect(() => {
    const counter = { val: 0 };
    const breathe = gsap.to(markRef.current, {
      opacity: 1,
      scale: 1.04,
      duration: 1.2,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });

    const tl = gsap.timeline({
      onComplete: () => {
        breathe.kill(); // stop the looping breathe tween before it fights the exit tween
        const exit = gsap.timeline({
          onComplete: () => onFinish?.(),
        });
        exit
          .to(countRef.current, { opacity: 0, y: -12, duration: 0.4, ease: 'power2.in' })
          .to(markRef.current, { opacity: 0, scale: 0.85, duration: 0.5, ease: 'power2.in' }, '<')
          .to(panelLRef.current, { xPercent: -100, duration: 1.1, ease: 'power4.inOut' }, '+=0.05')
          .to(panelRRef.current, { xPercent: 100, duration: 1.1, ease: 'power4.inOut' }, '<')
          .to(rootRef.current, { autoAlpha: 0, duration: 0.3 }, '-=0.15');
      },
    });

    tl.to(counter, {
      val: 100,
      duration: 2.4,
      ease: 'power2.inOut',
      onUpdate: () => setProgress(Math.round(counter.val)),
    });

    return () => {
      tl.kill();
      breathe.kill();
    };
  }, [onFinish]);

  return (
    <div ref={rootRef} className="fixed inset-0 z-[100] text-cream">
      {/* two panels that will wipe apart on exit */}
      <div ref={panelLRef} className="absolute inset-y-0 left-0 w-1/2 bg-ink" />
      <div ref={panelRRef} className="absolute inset-y-0 right-0 w-1/2 bg-ink" />

      <div className="absolute inset-0 flex flex-col items-center justify-center gap-6">
        <div ref={markRef} className="opacity-0">
          <MonogramIcon className="h-12 w-12 text-gold-1" />
        </div>

        <div ref={countRef} className="flex items-center gap-3 font-display text-2xl tracking-wider-2">
          <span>{String(progress).padStart(2, '0')}</span>
          <span className="text-gold-2">%</span>
        </div>

        <div className="h-px w-40 overflow-hidden bg-white/10">
          <div
            className="h-full bg-gradient-to-r from-gold-3 via-gold-1 to-gold-2"
            style={{ width: `${progress}%`, transition: 'width 0.1s linear' }}
          />
        </div>
      </div>
    </div>
  );
}

/** Simple geometric crest — swap for your real logo mark */
export function MonogramIcon({ className }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M24 4 L40 16 V32 L24 44 L8 32 V16 Z" stroke="currentColor" strokeWidth="1.4" />
      <path d="M24 12 L33 19 V29 L24 36 L15 29 V19 Z" stroke="currentColor" strokeWidth="1.4" />
      <path d="M24 20 V36" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}
