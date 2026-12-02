import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { CursorGlow } from './components/CursorGlow';
import { Education } from './components/Education';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { WhatIDo } from './components/WhatIDo';
import { useActiveSection } from './hooks/useActiveSection';

const SECTION_IDS = ['about', 'what-i-do', 'projects', 'skills', 'education', 'contact'];

export function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const activeSection = useActiveSection(SECTION_IDS);

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <div className="grid-bg" aria-hidden="true" />
      <CursorGlow />

      <div className="app-shell">
        <Navbar
          activeSection={activeSection}
          menuOpen={menuOpen}
          onMenuOpenChange={setMenuOpen}
        />

        <main id="main-content" inert={menuOpen || undefined}>
          <Hero />
          <About />
          <hr className="section-divider" aria-hidden="true" />
          <WhatIDo />
          <hr className="section-divider" aria-hidden="true" />
          <Projects />
          <hr className="section-divider" aria-hidden="true" />
          <Skills />
          <hr className="section-divider" aria-hidden="true" />
          <Education />
          <hr className="section-divider" aria-hidden="true" />
          <Contact />
        </main>

        <Footer inert={menuOpen || undefined} />
      </div>
    </MotionConfig>
  );
}

export default App;
