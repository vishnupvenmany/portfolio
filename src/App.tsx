import { useState, useCallback } from 'react';
import { BackgroundCanvas } from './components/BackgroundCanvas';
import { Cursor } from './components/Cursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Works } from './components/Works';
import { Experience } from './components/Experience';
import { Skills } from './components/Skills';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { InteractiveWorld } from './components/InteractiveWorld/InteractiveWorld';

function App() {
  const [isWorldActive, setIsWorldActive] = useState(false);

  const handleEnterWorld = useCallback(() => {
    setIsWorldActive(true);
  }, []);

  const handleExitWorld = useCallback(() => {
    setIsWorldActive(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <>
      {/* Background Interactive Particles */}
      <BackgroundCanvas />

      {/* Premium Cursor Glow (Desktop Only) */}
      <Cursor />

      {/* Header Sticky Navigation */}
      <Navbar />

      {/* Main Sections */}
      <main>
        <Hero onEnterWorld={handleEnterWorld} />
        <Works />
        <Experience />
        <Skills />
        <About />
        <Contact />
      </main>

      {/* Footer copyright bar */}
      <Footer />

      {/* Interactive World — Fullscreen overlay, mounted when active */}
      {isWorldActive && (
        <InteractiveWorld onExit={handleExitWorld} />
      )}
    </>
  );
}

export default App;
