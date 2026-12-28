'use client';

import { useRef, type PointerEvent, type CSSProperties } from 'react';

type Position = { x: number; y: number };

export default function useTouchImageZoom(
  enabled: boolean,
  isZoomed: boolean,
  setZoomed: (zoomed: boolean) => void,
  setPosition: (position: Position) => void,
) {
  const gesture = useRef<{ pointerId: number; x: number; y: number; moved: boolean } | null>(null);

  const positionAt = (event: PointerEvent<HTMLDivElement>): Position => {
    const bounds = event.currentTarget.getBoundingClientRect();
    return {
      x: Math.max(0, Math.min(100, ((event.clientX - bounds.left) / bounds.width) * 100)),
      y: Math.max(0, Math.min(100, ((event.clientY - bounds.top) / bounds.height) * 100)),
    };
  };

  return {
    style: { touchAction: enabled && isZoomed ? 'none' : undefined } as CSSProperties,
    onPointerDown(event: PointerEvent<HTMLDivElement>) {
      if (!enabled || event.pointerType !== 'touch' || !event.isPrimary) return;
      gesture.current = { pointerId: event.pointerId, x: event.clientX, y: event.clientY, moved: false };
      if (isZoomed) {
        event.currentTarget.setPointerCapture(event.pointerId);
        setPosition(positionAt(event));
      }
    },
    onPointerMove(event: PointerEvent<HTMLDivElement>) {
      const current = gesture.current;
      if (!enabled || !current || current.pointerId !== event.pointerId) return;
      if (Math.hypot(event.clientX - current.x, event.clientY - current.y) > 8) current.moved = true;
      if (isZoomed) {
        event.preventDefault();
        setPosition(positionAt(event));
      }
    },
    onPointerUp(event: PointerEvent<HTMLDivElement>) {
      const current = gesture.current;
      if (!enabled || !current || current.pointerId !== event.pointerId) return;
      gesture.current = null;
      const moved = current.moved || Math.hypot(event.clientX - current.x, event.clientY - current.y) > 8;
      if (!moved) {
        if (!isZoomed) setPosition(positionAt(event));
        setZoomed(!isZoomed);
      }
      if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
    },
    onPointerCancel() {
      // Scrolling an unzoomed image must never turn into a zoom gesture.
      gesture.current = null;
    },
  };
}
