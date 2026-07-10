import Link from "next/link";
import { RESTAURANT } from "@/data/config";

export function Footer() {
  return <footer className="site-footer">
    <div className="footer-title">Ein Tisch.<br />Ein guter Abend.</div>
    <div className="footer-grid">
      <div><p>{RESTAURANT.address.street}<br />{RESTAURANT.address.postalCode} {RESTAURANT.address.city}</p><a className="mono" href={`tel:${RESTAURANT.phoneHref}`}>{RESTAURANT.phone}</a></div>
      <div><p>Mi–Do 17:00–23:00<br />Fr–Sa bis 23:30<br />So 11:30–14:30 & 17:00–22:00</p></div>
      <nav aria-label="Footer"><Link href="/speisekarte">Speisekarte</Link><Link href="/reservierung">Reservierung</Link><Link href="/kontakt">Anfahrt</Link></nav>
      <nav aria-label="Rechtliches"><Link href="/impressum">Impressum</Link><Link href="/datenschutz">Datenschutz</Link></nav>
    </div>
    <div className="footer-bottom"><span>Gaststätte Luciano · Demo</span><span>Der Ofen ist ab Mittwoch wieder an.</span></div>
  </footer>;
}
