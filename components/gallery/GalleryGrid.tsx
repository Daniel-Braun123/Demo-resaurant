"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { GALLERY } from "@/data/gallery";

export function GalleryGrid() {
  const [index, setIndex] = useState<number | null>(null); const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => { if (index === null) dialog.current?.close(); else if (!dialog.current?.open) dialog.current?.showModal(); }, [index]);
  useEffect(() => { const key = (event: KeyboardEvent) => { if (index === null) return; if (event.key === "ArrowRight") setIndex((index + 1) % GALLERY.length); if (event.key === "ArrowLeft") setIndex((index - 1 + GALLERY.length) % GALLERY.length); if (event.key === "Escape") setIndex(null); }; addEventListener("keydown", key); return () => removeEventListener("keydown", key); }, [index]);
  return <><div className="gallery-grid">{GALLERY.map((image, i) => <button key={image.src} className="gallery-item" onClick={() => setIndex(i)} aria-label={`${image.alt} vergrößern`}><Image src={image.src} alt={image.alt} width={image.width} height={image.height} sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw" /><span className="mono">{String(i + 1).padStart(2, "0")}</span></button>)}</div>
    <dialog className="lightbox" ref={dialog} onClose={() => setIndex(null)} onClick={(event) => { if (event.target === dialog.current) setIndex(null); }} aria-label="Bildansicht">{index !== null && <div className="lightbox-inner"><button className="lightbox-close" onClick={() => setIndex(null)} aria-label="Bildansicht schließen"><X /></button><Image src={GALLERY[index].src} alt={GALLERY[index].alt} width={GALLERY[index].width} height={GALLERY[index].height} sizes="90vw" priority /><p>{GALLERY[index].alt}</p><button className="lightbox-prev" onClick={() => setIndex((index - 1 + GALLERY.length) % GALLERY.length)} aria-label="Vorheriges Bild"><ChevronLeft /></button><button className="lightbox-next" onClick={() => setIndex((index + 1) % GALLERY.length)} aria-label="Nächstes Bild"><ChevronRight /></button></div>}</dialog>
  </>;
}
