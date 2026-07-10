export type Shift = { from: string; to: string };
export type OpeningHour = { weekday: number; label: string; shifts: Shift[] };

export const OPENING_HOURS: OpeningHour[] = [
  { weekday: 1, label: "Montag", shifts: [] },
  { weekday: 2, label: "Dienstag", shifts: [] },
  { weekday: 3, label: "Mittwoch", shifts: [{ from: "17:00", to: "23:00" }] },
  { weekday: 4, label: "Donnerstag", shifts: [{ from: "17:00", to: "23:00" }] },
  { weekday: 5, label: "Freitag", shifts: [{ from: "17:00", to: "23:30" }] },
  { weekday: 6, label: "Samstag", shifts: [{ from: "16:30", to: "23:30" }] },
  { weekday: 0, label: "Sonntag", shifts: [{ from: "11:30", to: "14:30" }, { from: "17:00", to: "22:00" }] },
];
