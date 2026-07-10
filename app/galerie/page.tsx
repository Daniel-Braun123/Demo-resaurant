import type { Metadata } from "next";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
export const metadata: Metadata = { title:"Galerie",description:"Ein Abend bei Luciano – Küche, Biergarten und Gaststube." };
export default function GalleryPage(){return <><header className="page-hero page-shell"><p className="mono">EIN ABEND BEI LUCIANO</p><h1>Am besten sieht es aus, wenn alle Tische voll sind.</h1><p>Ein paar Eindrücke aus Küche, Gaststube und Biergarten. Für die Demo verwenden wir repräsentative Platzhalter.</p></header><div className="page-shell gallery-page"><GalleryGrid /></div></>}
