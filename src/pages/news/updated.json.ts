import type { APIRoute } from "astro";
import { NEWS, DIGESTS } from "../../lib/news";
// A tiny file that open pages and the freshness check read.
export const GET: APIRoute = () => new Response(JSON.stringify({ updated: NEWS.updated, digest: DIGESTS[0]?.date }), { headers: { "Content-Type": "application/json" } });
