import { useState } from 'react';

// Swap image URLs for your own room photography.
const ROOMS = [
  { name: 'Double Room', img: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=1600&auto=format&fit=crop' },
  { name: 'Twin Room', img: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=1600&auto=format&fit=crop' },
  { name: 'Single Room', img: 'https://images.unsplash.com/photo-1595576508898-0ad5c879a061?q=80&w=1600&auto=format&fit=crop' },
  { name: 'King Queen Room', img: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1600&auto=format&fit=crop' },
  { name: 'Rooftop Suite', img: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=1600&auto=format&fit=crop' },
];

export default function Rooms() {
  const [active, setActive] = useState(0);
  const room = ROOMS[active];

  return (
    <section className="bg-ink px-6 py-24 text-cream md:px-16">
      <div className="mx-auto max-w-6xl">
        <div className="relative aspect-[16/9] overflow-hidden">
          {ROOMS.map((r, i) => (
            <img
              key={r.name}
              src={r.img}
              alt={r.name}
              className="absolute inset-0 h-full w-full object-cover transition-opacity duration-700"
              style={{ opacity: i === active ? 1 : 0 }}
            />
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-6">
          <div className="flex gap-3">
            {ROOMS.map((r, i) => (
              <button
                key={r.name}
                onClick={() => setActive(i)}
                aria-label={`Show ${r.name}`}
                className={`h-14 w-20 overflow-hidden border transition ${
                  i === active ? 'border-gold-1' : 'border-white/10 opacity-60 hover:opacity-100'
                }`}
              >
                <img src={r.img} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>

          <div className="flex items-center gap-6">
            <span className="text-xs uppercase tracking-wider-2 text-cream/50">
              {String(active + 1).padStart(2, '0')} / {String(ROOMS.length).padStart(2, '0')}
            </span>
            <div className="flex gap-3">
              <button
                aria-label="Previous room"
                onClick={() => setActive((active - 1 + ROOMS.length) % ROOMS.length)}
                className="text-cream/70 hover:text-gold-1"
              >
                ←
              </button>
              <button
                aria-label="Next room"
                onClick={() => setActive((active + 1) % ROOMS.length)}
                className="text-cream/70 hover:text-gold-1"
              >
                →
              </button>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-6 border-t border-white/10 pt-6">
          <h3 className="font-display text-3xl">{room.name}</h3>
          <a
            href="/rooms"
            className="border border-gold-2 px-6 py-3 text-xs uppercase tracking-wider-2 text-gold-1 transition hover:bg-gold-2 hover:text-ink"
          >
            Reserve Now
          </a>
        </div>
      </div>
    </section>
  );
}
