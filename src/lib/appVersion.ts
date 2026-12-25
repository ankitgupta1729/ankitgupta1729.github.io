// The app's version: the last change to the site itself, not to its automatic content (src/data).
// Installed apps compare it with the one they last saw and tell the reader when it changes.
import { execSync } from "node:child_process";
export interface Change { id: string; date: string; note: string }
const log = (): Change[] => {
  try {
    return execSync("git log -12 --no-merges --format=%h%x09%cI%x09%s -- . \":(exclude)src/data\"", { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] })
      .trim().split("\n").filter(Boolean).map((l) => { const [id, date, ...n] = l.split("\t"); return { id, date, note: n.join("\t") }; });
  } catch { return []; }
};
export const CHANGES = log();
export const APP_VERSION = CHANGES[0]?.id ?? "dev";
