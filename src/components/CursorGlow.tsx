import { useEffect, useRef } from 'react';
import { usePointerFine } from '../hooks/usePointerFine';

export function CursorGlow() {
  const isFine = usePointerFine();
  const glowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isFine) return;
    const glow = glowRef.current;
    if (!glow) return;

    const onPointerMove = (e: PointerEvent) => {
      glow.style.left = `${e.clientX}px`;
      glow.style.top = `${e.clientY}px`;
      glow.classList.add('is-active');
    };

    const onPointerLeave = () => {
      glow.classList.remove('is-active');
    };

    document.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave);

    return () => {
      document.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [isFine]);

  if (!isFine) return null;

  return <div ref={glowRef} className="cursor-glow" aria-hidden="true" />;
}
