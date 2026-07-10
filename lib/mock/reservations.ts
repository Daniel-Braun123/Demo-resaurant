import { hash, seatsTaken } from "./availability";
import { MAX_CAPACITY_PER_SLOT } from "@/data/settings";

export type DemoReservation = { date: string; time: string; partySize: number; name: string; email: string; phone: string; message?: string };
const KEY = "luciano.demo.v1";
export async function submitReservation(value: DemoReservation) {
  await new Promise((resolve) => setTimeout(resolve, 900 + hash(value.email) * 600));
  if (seatsTaken(value.date, value.time) + value.partySize > MAX_CAPACITY_PER_SLOT) throw new Error("full");
  localStorage.setItem(KEY, JSON.stringify(value));
  return value;
}
export function loadReservation(): DemoReservation | null { try { const value = localStorage.getItem(KEY); return value ? JSON.parse(value) : null; } catch { return null; } }
export function clearReservation() { localStorage.removeItem(KEY); }
