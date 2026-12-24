import type { APIRoute } from "astro";
import { LIBRARY } from "../../lib/library";
export const GET: APIRoute = () => new Response(JSON.stringify(LIBRARY), { headers: { "Content-Type": "application/json" } });
