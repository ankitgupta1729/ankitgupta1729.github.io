import raw from "../data/countries.json";
import wb from "../data/worldbank.json";
import paths from "../data/world-paths.json";
import dots from "../data/world-dots.json";
export interface Country { n3: string; a2: string; a3: string; name: string; official: string; capital: string; region: string; sub: string; area: number; langs: string[]; money: string[]; borders: string[]; landlocked: boolean; un: boolean; dial: string; tld: string; slug: string; wb: Record<string, [number, number]> }
const data = (wb as any).data as Record<string, Record<string, [number, number]>>;
const slugify = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export const COUNTRIES: Country[] = (raw as any[]).map((c) => ({ n3: c[0], a2: c[1], a3: c[2], name: c[3], official: c[4], capital: c[5], region: c[6], sub: c[7], area: c[8], langs: c[9], money: c[10], borders: c[12], landlocked: c[14], un: !!c[15], dial: c[16], tld: c[17], slug: slugify(c[3]), wb: data[c[2] === "UNK" ? "XKX" : c[2]] ?? {} })).sort((a, b) => a.name.localeCompare(b.name));
export const BY_A3 = new Map(COUNTRIES.map((c) => [c.a3, c]));
export const PATHS = paths as Record<string, string>;
export const DOTS = dots as unknown as Record<string, [number, number]>;
export const WB_DATE = (wb as any).updated as string;
// key, name, how to print it, what it means
export const MEASURES = [
  { k: "pop", name: "Population", f: "n", log: true, note: "People living in the country." },
  { k: "dens", name: "People per km²", f: "d1", log: true, note: "Population divided by total area." },
  { k: "life", name: "Life expectancy", f: "yr", log: false, note: "Years a newborn would live if today's death rates stayed the same." },
  { k: "ppp", name: "Income per person", f: "$", log: true, note: "Economic output per person in international dollars, adjusted for local prices." },
  { k: "gdp", name: "Size of economy", f: "$", log: true, note: "Total output in current US dollars." },
  { k: "net", name: "Internet users", f: "%", log: false, note: "Share of people who used the internet in the last three months." },
  { k: "lit", name: "Adult literacy", f: "%", log: false, note: "Share of people aged 15 and over who can read and write a short statement." },
  { k: "fert", name: "Births per woman", f: "d2", log: false, note: "About 2.1 keeps a population steady without migration." },
  { k: "urban", name: "City dwellers", f: "%", log: false, note: "Share of people living in urban areas." },
  { k: "co2", name: "CO₂ per person", f: "t", log: true, note: "Tonnes of carbon dioxide a year, excluding land use." },
  { k: "forest", name: "Forest", f: "%", log: false, note: "Share of land covered by forest." },
  { k: "area", name: "Area", f: "km", log: true, note: "Total area in square kilometres." },
] as const;
export function fmt(v: number | undefined, f: string): string {
  if (v == null || !isFinite(v)) return "No figure";
  const big = (n: number) => (n >= 1e12 ? (n / 1e12).toFixed(2) + " trillion" : n >= 1e9 ? (n / 1e9).toFixed(n >= 1e11 ? 0 : 2) + " billion" : n >= 1e6 ? (n / 1e6).toFixed(n >= 1e8 ? 0 : 1) + " million" : Math.round(n).toLocaleString("en"));
  return f === "n" ? big(v) : f === "$" ? "$" + big(v) : f === "%" ? v.toFixed(v < 10 ? 1 : 0) + "%" : f === "yr" ? v.toFixed(1) + " years" : f === "t" ? v.toFixed(1) + " t" : f === "km" ? Math.round(v).toLocaleString("en") + " km²" : f === "d2" ? v.toFixed(2) : v.toFixed(v < 100 ? 1 : 0);
}
export const value = (c: Country, k: string): number | undefined => (k === "area" ? c.area : k === "dens" ? (c.wb.pop && c.area ? c.wb.pop[0] / c.area : undefined) : c.wb[k]?.[0]);
export const year = (c: Country, k: string): number | undefined => (k === "area" ? undefined : k === "dens" ? c.wb.pop?.[1] : c.wb[k]?.[1]);
export function rank(c: Country, k: string): [number, number] | null {
  const v = value(c, k); if (v == null) return null;
  const all = COUNTRIES.filter((x) => x.un).map((x) => value(x, k)).filter((x): x is number => x != null);
  return [all.filter((x) => x > v).length + 1, all.length];
}
/** Bounding box of each shape, so a country page carries only the shapes in view. */
const BOX = Object.fromEntries(Object.entries(PATHS).map(([k, d]) => { const n = d.match(/-?[\d.]+/g)!.map(Number); let a = [1e9, 1e9, -1e9, -1e9]; for (let i = 0; i + 1 < n.length; i += 2) a = [Math.min(a[0], n[i]), Math.min(a[1], n[i + 1]), Math.max(a[2], n[i]), Math.max(a[3], n[i + 1])]; return [k, a]; }));
export const inView = (id: string, x: number, y: number, w: number, h: number) => { const b = BOX[id]; return b[0] < x + w && b[2] > x && b[1] < y + h && b[3] > y; };
