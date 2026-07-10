"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  ["/speisekarte", "Speisekarte"], ["/ueber-uns", "Über uns"], ["/galerie", "Galerie"], ["/kontakt", "Kontakt"],
] as const;

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  useEffect(() => { const onScroll = () => setCompact(window.scrollY > 80); onScroll(); addEventListener("scroll", onScroll, { passive: true }); return () => removeEventListener("scroll", onScroll); }, []);
  useEffect(() => setOpen(false), [pathname]);
  return (
    <header className="site-header" data-compact={compact}>
      <div className="header-inner">
        <Link className="wordmark" href="/" aria-label="Luciano – Startseite"><span>LUCIANO</span><small>Nilkheim · seit 2003</small></Link>
        <button className="menu-toggle" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-controls="site-nav" aria-label={open ? "Menü schließen" : "Menü öffnen"}>{open ? <X /> : <Menu />}</button>
        <nav id="site-nav" className="site-nav" data-open={open} aria-label="Hauptnavigation">
          {links.map(([href, label]) => <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}>{label}</Link>)}
          <Link className="nav-reserve" href="/reservierung">Tisch reservieren</Link>
        </nav>
      </div>
    </header>
  );
}
