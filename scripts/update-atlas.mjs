// Latest figure for each country from the World Bank's open data (CC BY 4.0). Refreshed about once a month.
import { readFileSync, writeFileSync } from "node:fs";
const FILE = "src/data/worldbank.json", IND = { pop: "SP.POP.TOTL", gdp: "NY.GDP.MKTP.CD", ppp: "NY.GDP.PCAP.PP.CD", life: "SP.DYN.LE00.IN", lit: "SE.ADT.LITR.ZS", net: "IT.NET.USER.ZS", co2: "EN.GHG.CO2.PC.CE.AR5", forest: "AG.LND.FRST.ZS", fert: "SP.DYN.TFRT.IN", urban: "SP.URB.TOTL.IN.ZS" };
let old = {}; try { old = JSON.parse(readFileSync(FILE, "utf8")); } catch {}
if (old.updated && Date.now() - Date.parse(old.updated) < 30 * 864e5 && !process.env.FORCE) process.exit(0);
const out = { updated: new Date().toISOString(), data: {} };
for (const [k, id] of Object.entries(IND)) {
  try {
    const r = await fetch(`https://api.worldbank.org/v2/country/all/indicator/${id}?format=json&per_page=400&mrnev=1`, { signal: AbortSignal.timeout(60000) }), j = await r.json();
    for (const x of j[1]) if (x.countryiso3code && x.value != null) (out.data[x.countryiso3code] ??= {})[k] = [+(+x.value).toPrecision(6), +x.date];
    console.log(k, j[1].length);
  } catch (e) { console.log("FAIL", k, e.message); for (const c in old.data || {}) if (old.data[c][k]) (out.data[c] ??= {})[k] = old.data[c][k]; }
}
if (Object.keys(out.data).length > 150) writeFileSync(FILE, JSON.stringify(out));
