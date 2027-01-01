// purane client ko naam, number aur jagah dobara na likhni paray
const KEY = "ep-details";
type Details = { name: string; phone: string; venue: string };

export function loadSaved(): Partial<Details> {
  try { return JSON.parse(localStorage.getItem(KEY) ?? "{}") ?? {}; } catch { return {}; }
}
export function saveDetails({ name, phone, venue }: Details): Details {
  const details = { name, phone, venue };
  try { localStorage.setItem(KEY, JSON.stringify(details)); } catch { /* private mode */ }
  return details;
}
