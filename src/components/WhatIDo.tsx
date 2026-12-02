import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { CRAFT_ITEMS, type CraftItem } from '../data/portfolio';

function PillCanvas({ kind }: { kind: CraftItem['id'] }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = canvas.width;
    const H = canvas.height;
    let t = 0;
    let rafId = 0;

    const drawFrame = (time: number) => {
      ctx.clearRect(0, 0, W, H);

      if (kind === 'cursor') {
        const x = W * 0.32 + Math.sin(time * 0.025) * W * 0.22;
        const y = H * 0.28 + Math.cos(time * 0.018) * H * 0.16;

        ctx.save();
        ctx.translate(x, y);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, 17);
        ctx.lineTo(5, 13);
        ctx.lineTo(9, 21);
        ctx.lineTo(12, 19);
        ctx.lineTo(8, 12);
        ctx.lineTo(14, 12);
        ctx.closePath();
        ctx.fillStyle = 'rgba(247, 246, 242, 0.92)';
        ctx.fill();
        ctx.restore();

        const pulse = (time % 90) / 90;
        if (pulse < 0.45) {
          ctx.beginPath();
          ctx.arc(x + 2, y + 2, 4 + pulse * 26, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(224, 108, 108, ${0.5 - pulse})`;
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }
      } else if (kind === 'bars') {
        const bars = [0.58, 0.84, 0.48, 0.94, 0.7];
        const barW = 9;
        const gap = 6;
        const startX = (W - (bars.length * barW + (bars.length - 1) * gap)) / 2;
        const baseY = H - 13;

        bars.forEach((h, i) => {
          const maxH = H * 0.56;
          const wave = prefersReduced ? 0.78 : 0.55 + 0.45 * Math.sin(time * 0.032 + i * 0.8);
          const barH = maxH * h * wave;
          const x = startX + i * (barW + gap);

          ctx.beginPath();
          ctx.roundRect(x, baseY - barH, barW, barH, 3);
          ctx.fillStyle = `rgba(224, 108, 108, ${0.45 + h * 0.42})`;
          ctx.fill();
        });
      } else {
        const nodes = [
          { x: W * 0.24, y: H * 0.34 },
          { x: W * 0.5, y: H * 0.54 },
          { x: W * 0.76, y: H * 0.34 },
          { x: W * 0.5, y: H * 0.8 },
        ];
        const edges: [number, number][] = [
          [0, 1],
          [1, 2],
          [1, 3],
        ];

        edges.forEach(([a, b], idx) => {
          ctx.beginPath();
          ctx.moveTo(nodes[a].x, nodes[a].y);
          ctx.lineTo(nodes[b].x, nodes[b].y);
          ctx.strokeStyle = 'rgba(176, 64, 64, 0.45)';
          ctx.lineWidth = 1.25;
          ctx.stroke();

          if (!prefersReduced) {
            const progress = (time * 0.012 + idx * 0.33) % 1;
            const px = nodes[a].x + (nodes[b].x - nodes[a].x) * progress;
            const py = nodes[a].y + (nodes[b].y - nodes[a].y) * progress;
            ctx.beginPath();
            ctx.arc(px, py, 2.2, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(238, 146, 146, 0.9)';
            ctx.fill();
          }
        });

        nodes.forEach((n, i) => {
          const r = prefersReduced ? 4 : 3.8 + Math.sin(time * 0.045 + i) * 1.1;
          ctx.beginPath();
          ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(224, 108, 108, 0.85)';
          ctx.fill();
        });
      }
    };

    if (prefersReduced) {
      drawFrame(24);
      return;
    }

    const loop = () => {
      t += 1;
      drawFrame(t);
      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [kind, prefersReduced]);

  return <canvas ref={canvasRef} width={116} height={66} />;
}

export function WhatIDo() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(0);
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);
  const prefersReduced = useReducedMotion();

  const activeIndex = hoveredIndex ?? focusedIndex ?? selectedIndex;

  return (
    <section className="section" id="what-i-do" aria-labelledby="wid-heading">
      <div className="container wid-section">
        <p className="section-label">What I Do</p>
        <h2 id="wid-heading" className="sr-only">
          What I Do
        </h2>

        <div className="wid-list" onPointerLeave={() => setHoveredIndex(null)}>
          {CRAFT_ITEMS.map((item, idx) => {
            const isActive = activeIndex === idx;
            const isDimmed = activeIndex !== null && activeIndex !== idx;

            return (
              <div key={item.id} className="wid-row">
                <button
                  type="button"
                  className={`wid-trigger${isActive ? ' is-active' : ''}${isDimmed ? ' is-dimmed' : ''}`}
                  aria-expanded={isActive}
                  onPointerEnter={(e) => {
                    if (e.pointerType === 'mouse') {
                      setHoveredIndex(idx);
                    }
                  }}
                  onFocus={(e) => {
                    if (e.currentTarget.matches(':focus-visible')) {
                      setFocusedIndex(idx);
                    }
                  }}
                  onBlur={() => setFocusedIndex((prev) => (prev === idx ? null : prev))}
                  onClick={() => setSelectedIndex((prev) => (prev === idx ? null : idx))}
                >
                  <span className="wid-label">{item.prefix}</span>
                  <span className="wid-pill" aria-hidden="true">
                    <PillCanvas kind={item.id} />
                  </span>
                  <span className="wid-label">{item.suffix}</span>
                </button>

                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.p
                      className="wid-desc"
                      initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
                      transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
                    >
                      {item.description}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
