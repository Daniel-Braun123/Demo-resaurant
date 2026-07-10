export const euro = new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" });
export const dateLong = new Intl.DateTimeFormat("de-DE", { weekday: "short", day: "2-digit", month: "2-digit", year: "numeric" });
export function isoDate(date: Date) { return date.toISOString().slice(0, 10); }
