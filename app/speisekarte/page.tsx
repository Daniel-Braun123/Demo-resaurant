import type { Metadata } from "next";
import { MenuSheet } from "@/components/menu/MenuSheet";
export const metadata: Metadata = { title: "Speisekarte", description: "Pizza, Pasta, Schnitzel und Fisch – Lucianos aktuelle Demo-Speisekarte." };
export default function MenuPage() { return <><header className="page-hero page-shell"><p className="mono">DIE KARTE</p><h1>Was darf es heute sein?</h1><p>Pizza aus dem Steinofen, Pasta, Schnitzel und Fisch. Ohne Chichi, aber mit Hunger gekocht.</p></header><div className="page-shell menu-page"><MenuSheet /></div></>; }
