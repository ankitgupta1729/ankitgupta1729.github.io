export type Value = number | string | boolean | number[];
export type Control =
  | { id: string; label: string; kind: "range"; min: number; max: number; step: number; value: number; unit?: string }
  | { id: string; label: string; kind: "choice"; options: [string, string][]; value: string }
  | { id: string; label: string; kind: "toggle"; value: boolean }
  | { id: string; label: string; kind: "matrix"; value: number[] }
  | { id: string; label: string; kind: "text"; value: string }
  | { id: string; label: string; kind: "button" };
/** What the page needs to know about a simulation, kept apart from the 3D code so that pages stay light. */
export interface Meta { id: string; name: string; subject: string; line: string; controls: Control[]; idea: string[]; tries: string[]; formula?: string; sound?: boolean; links?: [string, string][] }
export type Read = [label: string, value: string][];
export interface Sim {
  /** Called for every frame. dt is in seconds, capped, and 0 while paused. */
  frame(dt: number): void;
  read(): Read;
  /** A control changed. */
  change?(id: string): void;
  press?(id: string): void;
  dispose?(): void;
}
export type Get = <T extends Value = number>(id: string) => T;
