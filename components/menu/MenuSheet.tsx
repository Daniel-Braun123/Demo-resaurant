"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { MENU } from "@/data/menu";
import { euro } from "@/lib/format";

export function MenuSheet() {
  const [active, setActive] = useState(MENU[0].id);
  const [photo, setPhoto] = useState<{ src: string; x: number; y: number } | null>(null);
  const frame = useRef(0);
  useEffect(() => { const sections = [...document.querySelectorAll<HTMLElement>("[data-category]")]; const observer = new IntersectionObserver((entries) => { const visible = entries.filter((entry) => entry.isIntersecting).sort((a,b) => b.intersectionRatio - a.intersectionRatio)[0]; if (visible) setActive((visible.target as HTMLElement).dataset.category || MENU[0].id); }, { rootMargin: "-20% 0px -65%", threshold: [0,.2,.5] }); sections.forEach((section) => observer.observe(section)); return () => observer.disconnect(); }, []);
  const showPhoto = (src: string | undefined, event: React.PointerEvent) => { if (!src || !matchMedia("(hover:hover) and (pointer:fine)").matches || matchMedia("(prefers-reduced-motion:reduce)").matches) return; cancelAnimationFrame(frame.current); setPhoto({ src, x: event.clientX, y: event.clientY }); };
  return <div className="menu-layout">
    <nav className="category-rail" aria-label="Speisekarten-Kategorien">{MENU.map((category) => <a href={`#${category.id}`} key={category.id} aria-current={active === category.id ? "true" : undefined}><span>{category.name}</span></a>)}</nav>
    <div className="menu-sheet">
      <header className="menu-sheet-head"><span>Gaststätte Luciano</span><span className="mono">KÜCHE · 2026</span></header>
      {MENU.map((category) => <section id={category.id} data-category={category.id} className="menu-category" key={category.id}><div className="menu-category-title"><h2>{category.name}</h2>{category.note && <p>{category.note}</p>}</div><div>{category.items.map((item) => <article className="menu-row" key={item.id} data-unavailable={!item.isAvailable} onPointerEnter={(event) => showPhoto(item.image, event)} onPointerMove={(event) => showPhoto(item.image, event)} onPointerLeave={() => setPhoto(null)}><div><h3>{item.name}{item.tags?.includes("vegetarisch") && <sup>ᵛ</sup>}{item.tags?.includes("vegan") && <sup>ᵍ</sup>}</h3>{item.description && <p>{item.description}</p>}{!item.isAvailable && <small>Heute nicht verfügbar</small>}</div><span className="menu-dots" aria-hidden="true"/><data className="mono" value={item.price}>{euro.format(item.price)}</data></article>)}</div></section>)}
      <footer className="menu-legend mono"><span>ᵛ vegetarisch</span><span>ᵍ vegan</span><p>Bei Allergien sprechen Sie uns bitte an. Alle Preise inkl. MwSt.</p></footer>
    </div>
    {photo && <div className="menu-polaroid" style={{ transform: `translate3d(${photo.x + 22}px, ${photo.y - 160}px, 0) rotate(-3deg)` }}><Image src={photo.src} alt="Vorschau des Gerichts" fill sizes="220px" /></div>}
  </div>;
}
