import type { Get, Meta, Sim, Value } from "./types";
/** Each simulation is its own small file, fetched only when someone opens it. */
export const LOAD: Record<string, () => Promise<{ default: (s: any, g: Get) => Sim }>> = Object.fromEntries(Object.entries(import.meta.glob("./sims/*.ts")).map(([k, v]) => [k.slice(7, -3), v as any]));
export const defaults = (m: Meta) => Object.fromEntries(m.controls.filter((c) => c.kind !== "button").map((c) => [c.id, (c as { value: Value }).value])) as Record<string, Value>;
