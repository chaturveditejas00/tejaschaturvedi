import { useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { FileText, Menu, X } from 'lucide-react';
import { NAV_ITEMS, SITE_META } from '../data/portfolio';

interface NavbarProps {
  activeSection: string;
  menuOpen: boolean;
  onMenuOpenChange: (open: boolean) => void;
}

export function Navbar({ activeSection, menuOpen, onMenuOpenChange }: NavbarProps) {
  const prefersReduced = useReducedMotion();
  const toggleBtnRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
      closeBtnRef.current?.focus();
    } else {
      document.body.style.overflow = '';
      if (wasOpenRef.current) {
        toggleBtnRef.current?.focus();
      }
    }
    wasOpenRef.current = menuOpen;
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onMenuOpenChange(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen, onMenuOpenChange]);

  const scrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  return (
    <>
      <header className="nav" role="banner">
        <div className="container nav-inner">
          <a href="#hero" className="nav-logo" onClick={scrollToTop} aria-label="Tejas Chaturvedi — Back to top">
            <span className="nav-logo-dot" aria-hidden="true" />
            <span>{SITE_META.brand}</span>
          </a>

          <nav aria-label="Main navigation">
            <ul className="nav-links">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className={`nav-link${isActive ? ' is-active' : ''}`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="nav-active-pill"
                          className="nav-active-pill"
                          transition={
                            prefersReduced
                              ? { duration: 0 }
                              : { type: 'spring', duration: 0.4, bounce: 0 }
                          }
                          aria-hidden="true"
                        />
                      )}
                      {item.label}
                    </a>
                  </li>
                );
              })}
              <li>
                <a
                  href={SITE_META.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nav-resume"
                >
                  <FileText size={15} strokeWidth={1.75} aria-hidden="true" />
                  <span>Resume</span>
                </a>
              </li>
            </ul>
          </nav>

          <button
            ref={toggleBtnRef}
            type="button"
            className="nav-toggle"
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => onMenuOpenChange(true)}
          >
            <Menu size={20} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            className="nav-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.99 }}
            transition={{ duration: prefersReduced ? 0.1 : 0.25, ease: [0.2, 0, 0, 1] }}
          >
            <button
              ref={closeBtnRef}
              type="button"
              className="nav-overlay-close"
              aria-label="Close navigation menu"
              onClick={() => onMenuOpenChange(false)}
            >
              <X size={20} strokeWidth={1.75} aria-hidden="true" />
            </button>

            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="nav-overlay-link"
                onClick={() => onMenuOpenChange(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href={SITE_META.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pill-btn"
              onClick={() => onMenuOpenChange(false)}
            >
              <FileText size={16} strokeWidth={1.75} aria-hidden="true" />
              <span>View Resume</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
