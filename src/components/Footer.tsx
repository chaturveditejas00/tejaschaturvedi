import { useReducedMotion } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import { SITE_META } from '../data/portfolio';

export function Footer({ inert }: { inert?: boolean }) {
  const prefersReduced = useReducedMotion();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  return (
    <footer className="footer" role="contentinfo" inert={inert}>
      <div className="container footer-inner">
        <p className="footer-copy">
          &copy; {SITE_META.copyrightYear} {SITE_META.name}
        </p>

        <div className="footer-links">
          <a
            href={SITE_META.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            GitHub
          </a>
          <a
            href={SITE_META.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            LinkedIn
          </a>
          <button
            type="button"
            className="back-to-top"
            onClick={scrollToTop}
            aria-label="Back to top"
          >
            <span>Back to top</span>
            <ArrowUp size={15} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
