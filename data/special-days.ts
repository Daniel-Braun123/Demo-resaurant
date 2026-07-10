export type SpecialDay = { date: string; closed: boolean; note: string };

export const SPECIAL_DAYS: SpecialDay[] = [
  { date: "2026-12-24", closed: true, note: "Heiligabend – der Ofen bleibt aus." },
  { date: "2026-12-31", closed: false, note: "Silvester – nur mit Reservierung." },
  { date: "2027-01-01", closed: true, note: "Neujahr – Ruhetag." },
];
