// Everything the chat asks of the database. Rules live in supabase/chat.sql: the browser can't get round them.
export interface Person { id: string; name: string; avatar_url: string | null }
export interface Room { id: string; slug: string | null; name: string | null; about: string | null; sort: number; last_at: string }
export interface Message { id: number; channel_id: string; user_id: string; body: string; reply_to: number | null; created_at: string; edited_at: string | null; deleted_at: string | null; state?: "sending" | "failed" }
export interface Private { id: string; state: "open" | "request"; person: string | null; waiting: boolean; last_body: string | null; last_mine: boolean | null; last_at: string; unread: number; blocked: boolean }
export interface Report { id: number; message_id: number; reason: string; copy: string; created_at: string; done_at: string | null; reporter: string }
export type Reactions = Record<number, Record<string, string[]>>;
export const FACES = ["👍", "❤️", "😂", "🎉", "🤔", "🙏"]; export const PAGE = 50;
declare global { interface Window { polyDB(): Promise<any>; PolyAuth: any; Poly: any; polyUrl(p: string): string } }
export class NotReady extends Error {}
/** Turns a database error into words for a person. Messages written in chat.sql are already plain. */
export function plain(e: any): string { const m = String(e?.message ?? e ?? ""); if (/JWT|not authenticated/i.test(m)) return "Your sign-in has run out. Sign in again."; if (e?.code === "P0001") return m; if (/fetch|network|timeout|abort/i.test(m)) return "No connection. Your message is still here, so you can try again."; return "That didn't work. Try again in a moment."; }
export class Api {
  people = new Map<string, Person>(); constructor(public sb: any) {}
  private async ok<T>(q: PromiseLike<{ data: T; error: any }>): Promise<T> { const { data, error } = await q; if (error) { if (["42P01", "PGRST205", "PGRST202", "42883"].includes(error.code)) throw new NotReady(); throw error; } return data; }
  rooms() { return this.ok<Room[]>(this.sb.from("chat_channels").select("*").not("slug", "is", null).order("sort")); }
  inbox() { return this.ok<Private[]>(this.sb.rpc("chat_inbox")); }
  async messages(channel: string, before?: number, after?: number) { let q = this.sb.from("chat_messages").select("*").eq("channel_id", channel).order("id", { ascending: false }).limit(after ? 200 : PAGE); if (before) q = q.lt("id", before); if (after) q = q.gt("id", after); const m = (await this.ok<Message[]>(q)).reverse(); await this.know(m.map((x) => x.user_id)); return m; }
  async one(id: number) { const m = (await this.ok<Message[]>(this.sb.from("chat_messages").select("*").eq("id", id)))[0]; if (m) await this.know([m.user_id]); return m; }
  async reactions(ids: number[]): Promise<Reactions> { const out: Reactions = {}; ids.forEach((i) => (out[i] = {})); for (let i = 0; i < ids.length; i += 200) for (const r of await this.ok<any[]>(this.sb.from("chat_reactions").select("message_id,user_id,emoji").in("message_id", ids.slice(i, i + 200)))) (out[r.message_id][r.emoji] ??= []).push(r.user_id); return out; }
  async know(ids: (string | null)[]) { const need = [...new Set(ids)].filter((i): i is string => !!i && !this.people.has(i)); if (!need.length) return; for (const p of await this.ok<Person[]>(this.sb.from("profiles").select("id,name,avatar_url").in("id", need))) this.people.set(p.id, p); for (const i of need) if (!this.people.has(i)) this.people.set(i, { id: i, name: "A reader", avatar_url: null }); }
  async find(text: string, me: string) { const t = text.replace(/[%_\\,()]/g, " ").trim(); if (t.length < 2) return []; const p = await this.ok<Person[]>(this.sb.from("profiles").select("id,name,avatar_url").ilike("name", `%${t}%`).neq("id", me).limit(12)); p.forEach((x) => this.people.set(x.id, x)); return p; }
  send(channel: string, message: string, reply: number | null) { return this.ok<Message>(this.sb.rpc("chat_send", { channel, message, reply })); }
  edit(message: number, words: string) { return this.ok(this.sb.rpc("chat_edit", { message, words })); }
  remove(message: number) { return this.ok(this.sb.rpc("chat_delete", { message })); }
  react(message: number, face: string) { return this.ok(this.sb.rpc("chat_react", { message, face })); }
  open(person: string) { return this.ok<string>(this.sb.rpc("chat_open", { person })); }
  answer(channel: string, action: "accept" | "hide" | "block") { return this.ok(this.sb.rpc("chat_answer", { channel, action })); }
  block(person: string, yes: boolean) { return this.ok(this.sb.rpc("chat_block", { person, yes })); }
  blocks() { return this.ok<{ blocked: string }[]>(this.sb.from("chat_blocks").select("blocked")).then(async (b) => { const i = b.map((x) => x.blocked); await this.know(i); return i; }); }
  read(channel: string) { return this.ok(this.sb.rpc("chat_read", { channel })); }
  report(message: number, why: string) { return this.ok(this.sb.rpc("chat_report", { message, why })); }
  me() { return this.ok<{ accepts: boolean; moderator: boolean }[]>(this.sb.from("chat_people").select("accepts,moderator")).then((r) => r[0] ?? { accepts: true, moderator: false }); }
  accepts(yes: boolean) { return this.ok(this.sb.rpc("chat_accepts", { yes })); }
  reports() { return this.ok<Report[]>(this.sb.from("chat_reports").select("*").is("done_at", null).order("id", { ascending: false }).limit(100)); }
  moderate(report: number, action: "keep" | "remove" | "mute") { return this.ok(this.sb.rpc("chat_moderate", { report, action })); }
}
