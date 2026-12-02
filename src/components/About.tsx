import { Sparkles } from 'lucide-react';
import { SITE_META } from '../data/portfolio';

export function About() {
  return (
    <section className="section" id="about" aria-labelledby="about-heading">
      <div className="container">
        <p className="section-label">About</p>

        <div className="about-grid">
          <div className="portrait-wrapper">
            <div className="portrait-glow" aria-hidden="true" />
            <div className="portrait-card">
              <img
                src={SITE_META.portraitUrl}
                alt="Tejas Chaturvedi portrait"
                width={360}
                height={480}
                loading="lazy"
              />
            </div>
          </div>

          <div className="about-content">
            <h2 id="about-heading" className="section-heading">
              I build things
              <br />
              for the web.
            </h2>

            <div className="about-body">
              <p>
                I&apos;m a B.Tech CSE student who learns by{' '}
                <span className="about-keyword">building working software</span>, breaking
                things, <span className="about-keyword">debugging</span> them, and figuring
                out what can be done better.
              </p>
              <p>
                I care about <span className="about-keyword">clean, maintainable code</span>,
                and I want to understand{' '}
                <span className="about-keyword">what happens underneath</span> instead of
                just watching an app run.
              </p>
            </div>

            <p className="about-motto">Seedha simple: build, test, improve.</p>

            <a href="#contact" className="pill-btn pill-btn--sm">
              <Sparkles size={15} strokeWidth={1.75} aria-hidden="true" />
              <span>Get in touch</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
