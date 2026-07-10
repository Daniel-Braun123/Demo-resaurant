import { OPENING_HOURS } from "@/data/opening-hours";

function minutes(date: Date) { return date.getHours() * 60 + date.getMinutes(); }
function fromClock(value: string) { const [hour, minute] = value.split(":").map(Number); return hour * 60 + minute; }
export function openingStatus(now: Date) {
  const day = OPENING_HOURS.find((entry) => entry.weekday === now.getDay());
  if (!day || day.shifts.length === 0) return { open: false, label: "Heute Ruhetag" };
  const current = minutes(now);
  const active = day.shifts.find((shift) => current >= fromClock(shift.from) && current < fromClock(shift.to));
  if (active) return { open: true, label: `Jetzt geöffnet · bis ${active.to}` };
  const next = day.shifts.find((shift) => current < fromClock(shift.from));
  return { open: false, label: next ? `Öffnet um ${next.from}` : "Heute bereits geschlossen" };
}
