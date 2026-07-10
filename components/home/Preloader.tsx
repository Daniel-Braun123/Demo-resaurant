"use client";

import { useEffect, useState } from "react";

export function Preloader() {
  const [active, setActive] = useState(false);
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || sessionStorage.getItem("luciano.preloader.seen")) return;
    setActive(true); const started = performance.now(); let raf = 0;
    const tick = (now: number) => { const progress = Math.min(1, (now - started) / 1200); setCount(Math.round(progress * 100)); if (progress < 1) raf = requestAnimationFrame(tick); else { sessionStorage.setItem("luciano.preloader.seen", "1"); setTimeout(() => setActive(false), 560); } };
    raf = requestAnimationFrame(tick); return () => cancelAnimationFrame(raf);
  }, []);
  if (!active) return null;
  return <div className="preloader" aria-hidden="true"><div className="preloader-half top" /><div className="preloader-half bottom" /><div className="preloader-content"><span>{String(count).padStart(2, "0")}</span><i style={{ transform: `scaleX(${count / 100})` }} /></div></div>;
}
