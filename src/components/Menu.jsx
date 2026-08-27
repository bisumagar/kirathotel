import gsap from 'gsap';
import { useEffect, useLayoutEffect, useRef } from 'react';

const CELLS = [
  { label: 'History', href: '/history', area: 'history' },
  { label: 'Wellness & Spa', href: '/wellness', area: 'wellness' },
  { label: 'Dining', href: '/dining', area: 'dining' },
  { label: 'Gallery', href: '/gallery', area: 'gallery' },
  { label: 'Rooms & Suites', href: '/rooms', area: 'rooms' },
  { label: 'Contact', href: '/contact', area: 'contact' },
  { label: 'Home', href: '/', area: 'home' },
  { label: 'About', href: '/about', area: 'about' },
];

// Mirrors the reference: a floor-plan-like grid rather than a stacked list.
const GRID_TEMPLATE = `
  "history wellness  wellness  dining  gallery" 1.1fr
  "history rooms     rooms     home    gallery" 1fr
  "history rooms     rooms     contact gallery" 0.8fr
  "history rooms     rooms     about   gallery" 0.8fr
  / 1fr 1.6fr 1.6fr 1fr 1fr
`;

export default function Menu({ open, onClose }) {
  const rootRef = useRef(null);
  const cellsRef = useRef([]);
  cellsRef.current = [];

  const addCellRef = (el) => {
    if (el && !cellsRef.current.includes(el)) cellsRef.current.push(el);
  };

  useLayoutEffect(() => {
    if (!rootRef.current) return;
    const tl = gsap.timeline({ paused: true });
    tl.set(rootRef.current, { autoAlpha: 0 })
      .to(rootRef.current, { autoAlpha: 1, duration: 0.3 })
      .fromTo(
        cellsRef.current,
        { autoAlpha: 0, y: 24, scale: 0.97 },
        { autoAlpha: 1, y: 0, scale: 1, duration: 0.55, ease: 'power3.out', stagger: 0.05 },
        '-=0.1'
      );

    if (open) tl.play();
    else tl.reverse();

    return () => tl.kill();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && onClose?.();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  return (
    <div
      ref={rootRef}
      className="invisible fixed inset-0 z-40 flex flex-col bg-[#050607] px-6 pb-10 pt-24 opacity-0 md:px-12"
      aria-hidden={!open}
    >
      <div
        className="grid flex-1 gap-3"
        style={{ gridTemplate: GRID_TEMPLATE }}
      >
        {CELLS.map((cell) => (
          <a
            key={cell.label}
            ref={addCellRef}
            href={cell.href}
            style={{ gridArea: cell.area }}
            className="group flex items-center justify-center border border-white/15 text-center text-[11px] uppercase tracking-wider-2 text-cream/70 transition-colors duration-300 hover:border-gold-2 hover:text-gold-1"
          >
            {cell.label}
          </a>
        ))}
      </div>

      <p className="pt-6 text-center text-[11px] uppercase tracking-wider-2 text-cream/40">
        Click on a room to navigate to that page
      </p>
    </div>
  );
}
