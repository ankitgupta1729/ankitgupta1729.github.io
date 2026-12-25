import { CHANGES, APP_VERSION } from "../lib/appVersion";
export const GET = () => new Response(JSON.stringify({ app: APP_VERSION, date: CHANGES[0]?.date ?? "", note: CHANGES[0]?.note ?? "", recent: CHANGES.slice(0, 8), built: new Date().toISOString() }), { headers: { "Content-Type": "application/json" } });
