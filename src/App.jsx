import React, { useState, useEffect, useLayoutEffect } from 'react';

import './styles/globals.css';

import CustomCursor  from './components/CustomCursor';
import Loader        from './components/Loader';
import Header        from './components/Header';
import Hero          from './components/Hero';
import About         from './components/About';
import Skills        from './components/Skills';
import Experience    from './components/Experience';
import Projects      from './components/Projects';
import Contact       from './components/Contact';
import Footer        from './components/Footer';

const SCROLL_STORAGE_KEY = 'portfolio_scroll_y';

function getSavedScrollY() {
  try {
    const raw = sessionStorage.getItem(SCROLL_STORAGE_KEY);
    const parsed = raw ? parseFloat(raw) : 0;
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  } catch {
    return 0;
  }
}

function App() {
  const [initialScrollY] = useState(() => getSavedScrollY());
  const [loaded, setLoaded] = useState(() => getSavedScrollY() > 0);

  // Restore exact scroll position on reload without rolling back to Hero
  useLayoutEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    if (initialScrollY > 0) {
      window.scrollTo({ top: initialScrollY, behavior: 'instant' });
      const raf1 = window.requestAnimationFrame(() => {
        window.scrollTo({ top: initialScrollY, behavior: 'instant' });
      });
      const timer = window.setTimeout(() => {
        window.scrollTo({ top: initialScrollY, behavior: 'instant' });
      }, 120);

      return () => {
        window.cancelAnimationFrame(raf1);
        window.clearTimeout(timer);
      };
    }
  }, [initialScrollY]);

  // Persist scroll position continuously so any reload stays at the current section
  useEffect(() => {
    let rafId = null;

    const saveScroll = () => {
      rafId = null;
      try {
        sessionStorage.setItem(SCROLL_STORAGE_KEY, String(window.scrollY));
      } catch {
        // Ignore storage errors in restricted environments
      }
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(saveScroll);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pagehide', saveScroll);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pagehide', saveScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <CustomCursor />
      {!loaded && <Loader onDone={() => setLoaded(true)} />}

      {loaded && (
        <div style={{ background: 'var(--midnight)', minHeight: '100vh' }}>
          <Header loaded={loaded} />
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Contact />
          <Footer />
        </div>
      )}
    </>
  );
}

export default App;
