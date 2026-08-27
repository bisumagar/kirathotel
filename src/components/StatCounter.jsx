import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLayoutEffect, useRef, useState } from 'react';

gsap.registerPlugin(ScrollTrigger);

export default function StatCounter({ value, suffix = '', label, sub }) {
  const [display, setDisplay] = useState(0);
  const ref = useRef(null);

  useLayoutEffect(() => {
    const target = { val: 0 };
    const trigger = ScrollTrigger.create({
      trigger: ref.current,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        gsap.to(target, {
          val: value,
          duration: 1.4,
          ease: 'power2.out',
          onUpdate: () => setDisplay(Math.round(target.val)),
        });
      },
    });
    return () => trigger.kill();
  }, [value]);

  return (
    <div ref={ref} className="border border-forest/15 bg-cream px-6 py-8">
      <div className="flex items-baseline gap-1 font-display text-4xl text-ink">
        <span>{String(display).padStart(value < 10 ? 2 : 1, '0')}</span>
        <span>{suffix}</span>
      </div>
      <div className="mt-2 text-xs uppercase tracking-wider-2 text-ink/60">{label}</div>
      {sub && <div className="mt-1 text-xs text-ink/40">{sub}</div>}
    </div>
  );
}
