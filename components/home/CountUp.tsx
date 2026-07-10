"use client";

import { useEffect, useRef, useState } from "react";
export function CountUp({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null); const [count, setCount] = useState(value);
  useEffect(() => { if (matchMedia("(prefers-reduced-motion: reduce)").matches) return; setCount(0); const node = ref.current; if (!node) return; const observer = new IntersectionObserver(([entry]) => { if (!entry.isIntersecting) return; const start = performance.now(); const frame = (now: number) => { const p = Math.min(1, (now - start) / 900); setCount(Math.round(value * (1 - Math.pow(1 - p, 4)))); if (p < 1) requestAnimationFrame(frame); }; requestAnimationFrame(frame); observer.disconnect(); }, { threshold: .5 }); observer.observe(node); return () => observer.disconnect(); }, [value]);
  return <span ref={ref}>{count}{suffix}</span>;
}
