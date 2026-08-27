import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLayoutEffect, useRef } from 'react';
import ScrollTextReveal from './ScrollTextReveal';
import StatCounter from './StatCounter';

gsap.registerPlugin(ScrollTrigger);

const INTRO_TEXT =
  'Nestled in the heart of the mountains, Kirant Hotel is a modern retreat where adventure and luxury exist in perfect harmony. Inspired by the spirit of exploration, the hotel offers a seamless blend of sleek design, breathtaking alpine landscapes, and world-class comfort.';

const EMPHASIZE = ['Kirant Hotel', 'modern retreat', 'the spirit of exploration', 'alpine landscapes', 'world-class comfort'];

const STATS = [
  { value: 40, label: 'Keys', sub: 'Luxurious rooms & private villas' },
  { value: 10, label: 'Acres', sub: 'Pristine Himalayan foothills' },
  { value: 3, label: 'Venues', sub: 'Bespoke fine dining' },
  { value: 360, label: 'Views', suffix: '°', sub: 'Panoramic Himalayan vistas' },
];

export default function About() {
  const panelRef = useRef(null);
  const imgRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        panelRef.current,
        { autoAlpha: 0, y: 40 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: panelRef.current, start: 'top 80%' },
        }
      );
      gsap.fromTo(
        imgRef.current,
        { clipPath: 'inset(0 0 100% 0)' },
        {
          clipPath: 'inset(0 0 0% 0)',
          duration: 1.1,
          ease: 'power4.out',
          scrollTrigger: { trigger: imgRef.current, start: 'top 80%' },
        }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* scroll-scrubbed intro line, dark section */}
      <section className="flex min-h-[70vh] items-center justify-center bg-ink px-6 py-24">
        <div className="max-w-4xl text-center">
          <ScrollTextReveal text={INTRO_TEXT} emphasize={EMPHASIZE} />
        </div>
      </section>

      {/* light welcome + stats section */}
      <section className="bg-cream px-6 py-24 text-ink md:px-16">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:items-center">
          <div ref={panelRef} className="opacity-0">
            <h2 className="font-display text-4xl text-forest md:text-5xl">
              A Legendary Welcome
              <br />
              Every Time
            </h2>
            <p className="mt-6 text-ink/70">
              Welcome to Kirant Hotel, where creativity meets functionality to craft spaces that
              inspire. With a passion for design and a commitment to excellence, we transform
              ordinary spaces into extraordinary experiences.
            </p>
            <p className="mt-4 text-ink/70">
              From architectural spaces that honor local craft to meticulously designed culinary
              and wellness journeys, we invite you to immerse yourself in a legacy of warmth and
              unforgettable elegance.
            </p>
            <a
              href="/about"
              className="mt-8 inline-block border border-forest bg-forest px-6 py-3 text-xs uppercase tracking-wider-2 text-cream transition hover:bg-transparent hover:text-forest"
            >
              About Us
            </a>
          </div>

          <div ref={imgRef} className="aspect-[4/3] overflow-hidden">
            <img
              src="https://kirant.webxnepal.com/_next/image?url=%2Fimages%2Fhome%2Freception-3.webp&w=1920&q=75"
              alt="Kirant reception"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="mx-auto mt-16 grid max-w-6xl grid-cols-2 gap-3 md:grid-cols-4">
          {STATS.map((s) => (
            <StatCounter key={s.label} {...s} />
          ))}
        </div>
      </section>
    </>
  );
}
