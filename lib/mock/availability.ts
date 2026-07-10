import { OPENING_HOURS } from "@/data/opening-hours";
import { MAX_CAPACITY_PER_SLOT, SLOT_INTERVAL } from "@/data/settings";
import { SPECIAL_DAYS } from "@/data/special-days";

export function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i += 1) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return (h >>> 0) / 4294967296;
}
export function seatsTaken(date: string, time: string) {
  const base = hash(`${date}|${time}`);
  const isPrime = time >= "18:30" && time <= "20:30";
  const isWeekend = [5, 6].includes(new Date(`${date}T12:00:00Z`).getUTCDay());
  const load = base * (isPrime ? 0.95 : 0.55) * (isWeekend ? 1.25 : 1);
  return Math.min(MAX_CAPACITY_PER_SLOT, Math.round(load * MAX_CAPACITY_PER_SLOT));
}
function minutes(value: string) { const [h, m] = value.split(":").map(Number); return h * 60 + m; }
function clock(total: number) { return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`; }
export function slotsForDate(date: string) {
  if (SPECIAL_DAYS.some((day) => day.date === date && day.closed)) return [];
  const weekday = new Date(`${date}T12:00:00Z`).getUTCDay();
  const hours = OPENING_HOURS.find((day) => day.weekday === weekday);
  if (!hours) return [];
  return hours.shifts.flatMap((shift) => {
    const values: string[] = [];
    for (let value = minutes(shift.from); value <= minutes(shift.to) - 60; value += SLOT_INTERVAL) values.push(clock(value));
    return values;
  });
}
