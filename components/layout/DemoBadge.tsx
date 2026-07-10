"use client";

import { useState } from "react";
import { clearReservation } from "@/lib/mock/reservations";

export function DemoBadge() {
  const [open, setOpen] = useState(false);
  const [motionOff, setMotionOff] = useState(false);
  const reset = () => { clearReservation(); sessionStorage.removeItem("luciano.preloader.seen"); location.reload(); };
  const toggleMotion = () => { const next = !motionOff; setMotionOff(next); document.documentElement.dataset.motion = next ? "off" : "on"; };
  return <div className="demo-control">
    {open && <div className="demo-panel" role="dialog" aria-label="Demo-Steuerung"><strong>Nur zur Vorführung</strong><p>Reservierungen bleiben in diesem Browser und werden nicht versendet.</p><button onClick={reset}>Demo-Daten zurücksetzen</button><button onClick={toggleMotion}>{motionOff ? "Animationen an" : "Animationen aus"}</button></div>}
    <button className="demo-badge" onClick={() => setOpen((value) => !value)} aria-expanded={open}>DEMO</button>
  </div>;
}
