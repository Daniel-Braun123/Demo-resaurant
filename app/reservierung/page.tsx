import type { Metadata } from "next";
import { ReservationFlow } from "@/components/reserve/ReservationFlow";
export const metadata: Metadata = { title: "Reservierung", description: "Unverbindliche Tischanfrage für Gaststätte Luciano." };
export default function ReservePage() { return <><header className="page-hero page-shell reserve-page-head"><p className="mono">TISCHANFRAGE · DEMO</p><h1>Ein guter Abend beginnt mit einem Platz.</h1><p>Wählen Sie Ihren Wunschtermin. Diese Demo sendet nichts – Ihre Anfrage bleibt lokal im Browser.</p></header><div className="page-shell reservation-page"><ReservationFlow /></div></>; }
