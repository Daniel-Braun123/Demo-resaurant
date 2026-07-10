"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CalendarPlus, Check, ChevronLeft, ChevronRight, Minus, Plus } from "lucide-react";
import { useEffect, useMemo, useReducer, useState } from "react";
import { MAX_ADVANCE_DAYS } from "@/data/settings";
import { RESTAURANT } from "@/data/config";
import { dateLong, isoDate } from "@/lib/format";
import { seatsTaken, slotsForDate } from "@/lib/mock/availability";
import { DemoReservation, loadReservation, submitReservation } from "@/lib/mock/reservations";
import { motionTokens } from "@/lib/motion";

type State = { step: 1 | 2 | 3; direction: number; date: string; time: string; partySize: number; name: string; email: string; phone: string; message: string; privacy: boolean; error: string; submitting: boolean };
type Action = { type: "field"; field: keyof State; value: State[keyof State] } | { type: "step"; step: State["step"]; direction: number } | { type: "restore"; value: DemoReservation } | { type: "error"; message: string };
const initial: State = { step: 1, direction: 1, date: "", time: "", partySize: 2, name: "", email: "", phone: "", message: "", privacy: false, error: "", submitting: false };
function reducer(state: State, action: Action): State { if (action.type === "field") return { ...state, [action.field]: action.value, error: "" }; if (action.type === "step") return { ...state, step: action.step, direction: action.direction, error: "" }; if (action.type === "restore") return { ...state, ...action.value, step: 3 }; return { ...state, error: action.message, submitting: false }; }

export function ReservationFlow() {
  const [state, dispatch] = useReducer(reducer, initial); const [mounted, setMounted] = useState(false); const reduce = useReducedMotion();
  useEffect(() => { const saved = loadReservation(); if (saved) dispatch({ type: "restore", value: saved }); else { const date = new Date(); date.setDate(date.getDate() + 2); while ([1,2].includes(date.getDay())) date.setDate(date.getDate() + 1); dispatch({ type: "field", field: "date", value: isoDate(date) }); } setMounted(true); }, []);
  const slots = useMemo(() => state.date ? slotsForDate(state.date) : [], [state.date]);
  const today = mounted ? isoDate(new Date()) : "2026-01-01"; const maxDate = mounted ? (() => { const d = new Date(); d.setDate(d.getDate() + MAX_ADVANCE_DAYS); return isoDate(d); })() : "2027-01-01";
  const next = () => { if (!state.date || !state.time) return dispatch({ type: "error", message: "Bitte wählen Sie ein Datum und eine Uhrzeit." }); dispatch({ type: "step", step: 2, direction: 1 }); };
  const submit = async () => {
    if (!state.name.trim() || !/^\S+@\S+\.\S+$/.test(state.email) || state.phone.trim().length < 6 || !state.privacy) return dispatch({ type: "error", message: "Bitte füllen Sie alle Pflichtfelder aus und stimmen Sie dem Datenschutz zu." });
    dispatch({ type: "field", field: "submitting", value: true });
    try { await submitReservation({ date: state.date, time: state.time, partySize: state.partySize, name: state.name, email: state.email, phone: state.phone, message: state.message }); dispatch({ type: "step", step: 3, direction: 1 }); dispatch({ type: "field", field: "submitting", value: false }); }
    catch { dispatch({ type: "error", message: "Dieser Zeitpunkt ist leider bereits ausgebucht. Bitte wählen Sie eine andere Uhrzeit." }); dispatch({ type: "step", step: 1, direction: -1 }); }
  };
  const variants = { enter: (direction:number) => ({ opacity: 0, transform: reduce ? "none" : `translateX(${direction * 24}px)` }), center: { opacity: 1, transform: "translateX(0)" }, exit: (direction:number) => ({ opacity: 0, transform: reduce ? "none" : `translateX(${direction * -24}px)` }) };
  return <div className="reservation-shell">
    <div className="reservation-progress" aria-hidden="true"><i style={{ transform: `scaleX(${state.step / 3})` }} /></div>
    <div className="reservation-steps mono" aria-label={`Schritt ${state.step} von 3`}><span data-active={state.step === 1}>1 · Wann?</span><span data-active={state.step === 2}>2 · Wer?</span><span data-active={state.step === 3}>3 · Anfrage</span></div>
    <div aria-live="polite" className="sr-only">Schritt {state.step} von 3</div>
    {state.error && <p className="form-error" role="alert">{state.error}</p>}
    <AnimatePresence mode="wait" custom={state.direction}>
      {state.step === 1 && <motion.section key="when" custom={state.direction} variants={variants} initial="enter" animate="center" exit="exit" transition={{ duration: reduce ? .15 : motionTokens.duration.base, ease: motionTokens.easing.out }}>
        <div className="form-heading"><h2>Wann dürfen wir den Tisch decken?</h2><p>Die Anfrage ist unverbindlich. Wir bestätigen telefonisch.</p></div>
        <div className="when-grid">
          <div className="field"><label htmlFor="date">Datum</label><input id="date" type="date" min={today} max={maxDate} value={state.date} onChange={(e) => { dispatch({ type: "field", field: "date", value: e.target.value }); dispatch({ type: "field", field: "time", value: "" }); }} /></div>
          <div className="field"><label>Personen</label><div className="stepper"><button onClick={() => dispatch({ type: "field", field: "partySize", value: Math.max(1, state.partySize - 1) })} aria-label="Eine Person weniger"><Minus /></button><output className="mono">{state.partySize}</output><button onClick={() => dispatch({ type: "field", field: "partySize", value: Math.min(12, state.partySize + 1) })} aria-label="Eine Person mehr"><Plus /></button></div></div>
        </div>
        <fieldset className="slot-field"><legend>Uhrzeit</legend>{slots.length ? <div className="slot-grid" role="radiogroup" aria-label="Verfügbare Uhrzeiten">{slots.map((slot) => { const taken = seatsTaken(state.date, slot); const full = taken + state.partySize > 100; const busy = taken > 70; return <button key={slot} role="radio" aria-checked={state.time === slot} aria-disabled={full} disabled={full} data-busy={busy} data-selected={state.time === slot} onClick={() => dispatch({ type: "field", field: "time", value: slot })}><span className="mono">{slot}</span><small>{full ? "ausgebucht" : busy ? "fast voll" : "frei"}</small></button>; })}</div> : <p className="closed-note">Heute ist Ruhetag. Wählen Sie einen anderen Abend – dann ist der Ofen wieder an.</p>}</fieldset>
        <div className="form-actions"><button className="form-primary" onClick={next}>Weiter <ChevronRight /></button></div>
      </motion.section>}
      {state.step === 2 && <motion.section key="who" custom={state.direction} variants={variants} initial="enter" animate="center" exit="exit" transition={{ duration: reduce ? .15 : motionTokens.duration.base, ease: motionTokens.easing.out }}>
        <div className="form-heading"><h2>Auf welchen Namen?</h2><p>Damit wir Sie für die Bestätigung erreichen.</p></div>
        <div className="contact-grid"><div className="field full"><label htmlFor="name">Name *</label><input id="name" autoComplete="name" value={state.name} onChange={(e) => dispatch({ type: "field", field: "name", value: e.target.value })} /></div><div className="field"><label htmlFor="email">E-Mail *</label><input id="email" type="email" autoComplete="email" value={state.email} onChange={(e) => dispatch({ type: "field", field: "email", value: e.target.value })} /></div><div className="field"><label htmlFor="phone">Telefon *</label><input id="phone" type="tel" autoComplete="tel" value={state.phone} onChange={(e) => dispatch({ type: "field", field: "phone", value: e.target.value })} /></div><div className="field full"><label htmlFor="message">Noch etwas, das wir wissen sollten?</label><textarea id="message" rows={4} value={state.message} onChange={(e) => dispatch({ type: "field", field: "message", value: e.target.value })} placeholder="Kinderstuhl, Geburtstag, Platz im Biergarten …" /></div></div>
        <label className="check"><input type="checkbox" checked={state.privacy} onChange={(e) => dispatch({ type: "field", field: "privacy", value: e.target.checked })} /><span><Check /></span><em>Ich habe die Datenschutzhinweise gelesen und stimme der Verarbeitung für diese Demo-Anfrage zu. *</em></label>
        <div className="form-actions split"><button className="form-back" onClick={() => dispatch({ type: "step", step: 1, direction: -1 })}><ChevronLeft /> Zurück</button><button className="form-primary" onClick={submit} disabled={state.submitting}>{state.submitting ? <span className="loading-dots" aria-label="Anfrage wird gesendet"><i/><i/><i/></span> : <>Anfrage senden <ChevronRight /></>}</button></div>
      </motion.section>}
      {state.step === 3 && <motion.section key="done" className="ticket-stage" custom={state.direction} variants={variants} initial="enter" animate="center" exit="exit" transition={{ duration: .2 }}>
        <div className="ticket" aria-label="Reservierungsanfrage"><div className="ticket-inner"><strong>GASTSTÄTTE LUCIANO</strong><span>{RESTAURANT.address.street}</span><div className="ticket-rule"/><dl><div><dt>TISCH</dt><dd>{state.date ? dateLong.format(new Date(`${state.date}T12:00:00`)) : ""}</dd></div><div><dt>UHRZEIT</dt><dd>{state.time}</dd></div><div><dt>PERSONEN</dt><dd>{state.partySize}</dd></div><div><dt>NAME</dt><dd>{state.name}</dd></div></dl><div className="ticket-rule"/><div className="ticket-status"><span>STATUS</span><strong>ANGEFRAGT</strong></div><div className="ticket-rule"/><p>Wir melden uns telefonisch<br />zur Bestätigung.</p><div className="ticket-teeth">⌐ ⌐ ⌐ ⌐ ⌐ ⌐ ⌐ ⌐</div></div></div>
        <p className="ticket-note">Die Anfrage ist gespeichert – nur in diesem Browser.</p><div className="ticket-actions"><button onClick={() => dispatch({ type: "step", step: 1, direction: -1 })}>Anfrage ändern</button><button onClick={() => addCalendar(state)}><CalendarPlus /> Zum Kalender hinzufügen</button></div>
      </motion.section>}
    </AnimatePresence>
  </div>;
}

function addCalendar(state: State) { const start = `${state.date.replaceAll("-","")}T${state.time.replace(":","")}00`; const blob = new Blob([`BEGIN:VCALENDAR\nVERSION:2.0\nBEGIN:VEVENT\nDTSTART:${start}\nSUMMARY:Anfrage bei Gaststätte Luciano\nLOCATION:${RESTAURANT.address.street}, ${RESTAURANT.address.city}\nEND:VEVENT\nEND:VCALENDAR`], { type: "text/calendar" }); const link = document.createElement("a"); link.href = URL.createObjectURL(blob); link.download = "luciano-anfrage.ics"; link.click(); URL.revokeObjectURL(link.href); }
