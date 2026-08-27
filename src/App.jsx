import { useState } from 'react';
import About from './components/About';
import Footer from './components/Footer';
import Header from './components/Header';
import Hero from './components/Hero';
import Menu from './components/Menu';
import Preloader from './components/Preloader';
import Rooms from './components/Rooms';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [heroReady, setHeroReady] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [muted, setMuted] = useState(true);

  return (
    <>
      {loading && (
        <Preloader
          onFinish={() => {
            setLoading(false);
            setHeroReady(true); // tells Hero to play its entrance timeline
          }}
        />
      )}

      <Header
        menuOpen={menuOpen}
        onMenuToggle={() => setMenuOpen((v) => !v)}
        muted={muted}
        onToggleMute={() => setMuted((v) => !v)}
      />
      <Menu open={menuOpen} onClose={() => setMenuOpen(false)} />

      <main>
        <Hero playEntrance={heroReady} />
        <About />
        <Rooms />
        <Footer />
      </main>
    </>
  );
}
