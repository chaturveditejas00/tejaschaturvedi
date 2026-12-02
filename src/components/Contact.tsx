import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Check, Copy, ExternalLink, FileText } from 'lucide-react';
import { SITE_META } from '../data/portfolio';

export function Contact() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_META.email);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = SITE_META.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }

    setCopied(true);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section className="section" id="contact" aria-labelledby="contact-heading">
      <div className="container">
        <div className="contact-box">
          <p className="section-label">Contact</p>
          <h2 id="contact-heading" className="contact-headline">
            Have an idea, project, or role worth discussing? Let&apos;s connect.
          </h2>

          <div className="contact-actions">
            <button
              type="button"
              className="pill-btn pill-btn--primary"
              onClick={handleCopyEmail}
              aria-label={
                copied
                  ? `${SITE_META.email} copied to clipboard`
                  : `Copy email address ${SITE_META.email}`
              }
            >
              <span className="email-btn-icon" aria-hidden="true">
                <AnimatePresence mode="popLayout" initial={false}>
                  {copied ? (
                    <motion.span
                      key="check"
                      initial={{
                        opacity: 0,
                        scale: 0.25,
                        filter: prefersReduced ? 'none' : 'blur(4px)',
                      }}
                      animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                      exit={{
                        opacity: 0,
                        scale: 0.25,
                        filter: prefersReduced ? 'none' : 'blur(4px)',
                      }}
                      transition={{ type: 'spring', duration: 0.3, bounce: 0 }}
                      style={{ display: 'inline-flex' }}
                    >
                      <Check size={16} strokeWidth={2} />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="copy"
                      initial={{
                        opacity: 0,
                        scale: 0.25,
                        filter: prefersReduced ? 'none' : 'blur(4px)',
                      }}
                      animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                      exit={{
                        opacity: 0,
                        scale: 0.25,
                        filter: prefersReduced ? 'none' : 'blur(4px)',
                      }}
                      transition={{ type: 'spring', duration: 0.3, bounce: 0 }}
                      style={{ display: 'inline-flex' }}
                    >
                      <Copy size={16} strokeWidth={1.75} />
                    </motion.span>
                  )}
                </AnimatePresence>
              </span>
              <span>{copied ? 'Email copied' : SITE_META.email}</span>
            </button>

            <a
              href={SITE_META.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pill-btn pill-btn--sm pill-btn--ghost"
            >
              <span>LinkedIn</span>
              <ExternalLink size={14} strokeWidth={1.75} aria-hidden="true" />
            </a>

            <a
              href={SITE_META.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pill-btn pill-btn--sm pill-btn--ghost"
            >
              <span>GitHub</span>
              <ExternalLink size={14} strokeWidth={1.75} aria-hidden="true" />
            </a>

            <a
              href={SITE_META.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pill-btn pill-btn--sm pill-btn--ghost"
            >
              <FileText size={15} strokeWidth={1.75} aria-hidden="true" />
              <span>Download resume</span>
            </a>
          </div>

          <span className="sr-only" role="status">
            {copied ? 'Email copied to clipboard' : ''}
          </span>

          <p className="contact-hinglish">Kaam simple rakho, execution strong rakho.</p>
        </div>
      </div>
    </section>
  );
}
