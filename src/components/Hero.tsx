import { Fragment } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowDownRight, Sparkles } from 'lucide-react';
import { HERO_TRUST_STACK, SITE_META } from '../data/portfolio';

export function Hero() {
  const prefersReduced = useReducedMotion();

  const enterProps = (delay: number) => ({
    initial: prefersReduced
      ? { opacity: 0 }
      : { opacity: 0, y: 12, filter: 'blur(4px)' },
    animate: prefersReduced
      ? { opacity: 1 }
      : { opacity: 1, y: 0, filter: 'blur(0px)' },
    transition: {
      duration: 0.3,
      delay: prefersReduced ? 0 : delay,
      ease: [0.2, 0, 0, 1] as const,
    },
  });

  return (
    <section className="hero container" id="hero" aria-labelledby="hero-heading">
      <div className="hero-main">
        <motion.div className="hero-status" {...enterProps(0)}>
          <span className="hero-status-dot" aria-hidden="true" />
          <span>Open to internships &amp; full-stack roles</span>
        </motion.div>

        <motion.h1 id="hero-heading" className="hero-headline" {...enterProps(0.1)}>
          Building ideas into working technology.
        </motion.h1>

        <motion.p className="hero-subline" {...enterProps(0.2)}>
          {SITE_META.name} · {SITE_META.role} · {SITE_META.location}
        </motion.p>

        <motion.div className="hero-ctas" {...enterProps(0.3)}>
          <a href="#projects" className="pill-btn pill-btn--primary">
            <Sparkles size={16} strokeWidth={1.75} aria-hidden="true" />
            <span>See my work</span>
          </a>
          <a href="#contact" className="hero-cta-link">
            <span>Get in touch</span>
            <ArrowDownRight size={16} strokeWidth={1.75} aria-hidden="true" />
          </a>
        </motion.div>

        <motion.div className="hero-trust" aria-label="Core technologies" {...enterProps(0.4)}>
          {HERO_TRUST_STACK.map((tech, idx) => (
            <Fragment key={tech}>
              <span className="hero-trust-item">{tech}</span>
              {idx < HERO_TRUST_STACK.length - 1 && (
                <span className="hero-trust-sep" aria-hidden="true" />
              )}
            </Fragment>
          ))}
        </motion.div>
      </div>

      <motion.div className="hero-scroll-cue" aria-hidden="true" {...enterProps(0.5)}>
        <span>Scroll</span>
        <div className="hero-scroll-line" />
      </motion.div>
    </section>
  );
}
