"use client";

import { useEffect, useRef } from "react";

export function LampLayer() {
  const lamp = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = lamp.current;
    if (!node || matchMedia("(prefers-reduced-motion: reduce)").matches || matchMedia("(pointer: coarse)").matches) return;
    let targetX = innerWidth * 0.64, targetY = innerHeight * 0.18, x = targetX, y = targetY, raf = 0;
    const pointer = (event: PointerEvent) => { targetX = event.clientX; targetY = event.clientY; };
    const frame = () => { x += (targetX - x) * 0.045; y += (targetY - y) * 0.045; node.style.transform = `translate3d(${x}px, ${y}px, 0)`; raf = requestAnimationFrame(frame); };
    addEventListener("pointermove", pointer, { passive: true }); raf = requestAnimationFrame(frame);
    return () => { removeEventListener("pointermove", pointer); cancelAnimationFrame(raf); };
  }, []);
  return <div ref={lamp} className="lamp-layer" aria-hidden="true" />;
}
