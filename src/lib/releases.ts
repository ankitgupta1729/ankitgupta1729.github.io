// The updates worth telling readers about, newest first. They live in src/data/releases.json and are written by hand:
// a push that adds no entry there reaches everyone silently. Installed apps read them from /releases.json.
import list from "../data/releases.json";
export interface Release { id: string; title: string; note: string }
// An id is the day it went out, with a letter for a second one that day (2026-12-28, 2026-12-28b), so ids sort by age.
export const RELEASES: Release[] = [...(list as Release[])].sort((a, b) => (a.id < b.id ? 1 : -1));
export const day = (r: Release) => new Date(r.id.slice(0, 10) + "T12:00:00Z");
export const BUILT = new Date().toISOString();
