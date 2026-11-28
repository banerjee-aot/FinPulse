import { useEffect, useState } from 'react';
import { useAppSelector } from '@/store/hooks';

export interface RipplePoint {
  id: number;
  x: number;
  y: number;
}

export function useCursorRipple() {
  const enabled = useAppSelector((s) => s.theme.cursorRippleEnabled);
  const [ripples, setRipples] = useState<RipplePoint[]>([]);

  useEffect(() => {
    if (!enabled) return;
    const onPointerDown = (event: PointerEvent) => {
      const id = Date.now() + Math.random();
      setRipples((prev) => [...prev.slice(-6), { id, x: event.clientX, y: event.clientY }]);
      window.setTimeout(() => {
        setRipples((prev) => prev.filter((item) => item.id !== id));
      }, 650);
    };

    window.addEventListener('pointerdown', onPointerDown);
    return () => window.removeEventListener('pointerdown', onPointerDown);
  }, [enabled]);

  return { enabled, ripples };
}
