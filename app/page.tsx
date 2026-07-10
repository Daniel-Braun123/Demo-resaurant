import Image from "next/image";
import { ArrowDownRight } from "lucide-react";
import { Preloader } from "@/components/home/Preloader";
import { CountUp } from "@/components/home/CountUp";
import { Reveal } from "@/components/motion/Reveal";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { RESTAURANT } from "@/data/config";

const highlights = [
  { title: "Pizza aus dem Steinofen", text: "Dünner Boden, kräftiger Rand, 380 °C.", image: "/images/pizza.jpg" },
  { title: "Pasta, wie sie sein soll", text: "Gute Zutaten, kein großes Gerede.", image: "/images/pasta.jpg" },
  { title: "Unter den Kastanien", text: "Achtzig Plätze, Lichterketten, kaltes Bier.", image: "/images/biergarten.jpg" },
  { title: "Wenn gefeiert wird", text: "Rücken wir im Nebenraum die Tische zusammen.", image: "/images/feier.jpg" },
];

export default function HomePage() {
  return <>
    <Preloader />
    <section className="home-hero">
      <Image className="hero-image" src="/images/hero.jpg" alt="Lucianos Steinofen leuchtet am Abend" fill priority fetchPriority="high" sizes="100vw" />
      <div className="hero-scrim" />
      <div className="hero-content page-shell">
        <p className="hero-since mono">Seit 2003 · Aschaffenburg-Nilkheim</p>
        <h1><span>Am Abend</span><span>brennt der</span><span className="hero-accent">Ofen.</span></h1>
        <p className="hero-copy">Deutsch-italienische Küche, Steinofenpizza und ein Biergarten für lange Abende.</p>
        <div className="button-row"><MagneticButton href="/reservierung">Tisch reservieren</MagneticButton><MagneticButton href="/speisekarte" secondary>Karte ansehen <ArrowDownRight size={18} /></MagneticButton></div>
      </div>
      <div className="hero-meta page-shell mono"><span>Mi–So · 17:00–23:00</span><a href={`tel:${RESTAURANT.phoneHref}`}>{RESTAURANT.phone}</a></div>
    </section>
    <div className="marquee" aria-label="Pizza, Pasta, Biergarten, Feiern, Fisch und Schnitzel"><div>Pizza · Pasta · Biergarten · Feiern · Fisch · Schnitzel · Pizza · Pasta · Biergarten · Feiern · Fisch · Schnitzel ·</div></div>
    <section className="section page-shell"><div className="intro-split"><Reveal><h2 className="section-title">Was heute auf den Tisch kommt.</h2></Reveal><Reveal delay={120}><p>Luciano kocht italienisch, die Gaststätte bleibt fränkisch. Deshalb stehen Pizza und Schnitzel ganz selbstverständlich nebeneinander.</p></Reveal></div>
      <div className="highlight-grid">{highlights.map((item, index) => <Reveal key={item.title} className={`highlight highlight-${index + 1}`} delay={index * 90}><div className="highlight-image"><Image src={item.image} alt="" fill sizes="(max-width: 800px) 100vw, 50vw" /></div><div className="highlight-copy"><h3>{item.title}</h3><p>{item.text}</p></div></Reveal>)}</div>
    </section>
    <section className="stats-band"><div className="page-shell stats-grid"><div><strong className="mono"><CountUp value={23} suffix="+" /></strong><span>Jahre in Nilkheim</span></div><div><strong className="mono"><CountUp value={80} /></strong><span>Plätze im Biergarten</span></div><div><strong className="mono"><CountUp value={1} /></strong><span>Ofen, jeden Abend heiß</span></div></div></section>
    <section className="biergarten-strip"><Image src="/images/biergarten-wide.jpg" alt="Biergarten unter Kastanienbäumen mit warmen Lichterketten" fill sizes="100vw" /><div className="biergarten-copy"><span className="mono">Wenn die Lichter angehen</span><h2>Bleibt man noch auf eins.</h2></div></section>
    <section className="reserve-cta section"><div className="page-shell"><Reveal><p>Heute schon etwas vor?</p><h2>Wir halten Ihnen<br />einen Tisch frei.</h2><div className="button-row"><MagneticButton href="/reservierung">Reservierung anfragen</MagneticButton><a className="mono phone-link" href={`tel:${RESTAURANT.phoneHref}`}>Oder anrufen · {RESTAURANT.phone}</a></div></Reveal></div></section>
  </>;
}
