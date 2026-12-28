import { RELEASES, BUILT } from "../lib/releases";
export const GET = () => new Response(JSON.stringify({ recent: RELEASES.slice(0, 8), built: BUILT }), { headers: { "Content-Type": "application/json" } });
