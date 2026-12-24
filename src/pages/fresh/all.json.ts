import type { APIRoute } from "astro";
import { ALL, FRESH_UPDATED } from "../../lib/fresh";
export const GET: APIRoute = () => new Response(JSON.stringify({ updated: FRESH_UPDATED, items: ALL }), { headers: { "Content-Type": "application/json" } });
