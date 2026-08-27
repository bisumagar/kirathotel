import { useEffect, useState } from 'react';
import { MonogramIcon } from './Preloader';

export default function Header({ menuOpen, onMenuToggle, muted, onToggleMute }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 flex items-center justify-between px-6 py-5 transition-colors duration-500 md:px-10 ${
        scrolled && !menuOpen ? 'bg-ink/80 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <button
        aria-label={muted ? 'Unmute' : 'Mute'}
        onClick={onToggleMute}
        className="text-cream/80 transition hover:text-gold-1"
      >
        {muted ? <SpeakerOffIcon /> : <SpeakerOnIcon />}
      </button>

      <a href="/" aria-label="Home" className="text-gold-1">
        <MonogramIcon className="h-7 w-7" />
      </a>

      <button
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        onClick={onMenuToggle}
        className="relative flex h-6 w-7 flex-col justify-between text-cream"
      >
        <span
          className={`h-px w-full bg-current transition-transform duration-300 ${
            menuOpen ? 'translate-y-[11px] rotate-45' : ''
          }`}
        />
        <span
          className={`h-px w-full bg-current transition-opacity duration-300 ${menuOpen ? 'opacity-0' : ''}`}
        />
        <span
          className={`h-px w-full bg-current transition-transform duration-300 ${
            menuOpen ? '-translate-y-[11px] -rotate-45' : ''
          }`}
        />
      </button>
    </header>
  );
}

function SpeakerOnIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M4 9v6h4l5 4V5L8 9H4Z" />
      <path d="M17 8a5 5 0 0 1 0 8" />
    </svg>
  );
}
function SpeakerOffIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M4 9v6h4l5 4V5L8 9H4Z" />
      <path d="M16 9l5 5M21 9l-5 5" />
    </svg>
  );
}
