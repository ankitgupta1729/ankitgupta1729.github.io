import { JOBS, UPDATED } from "../../lib/jobs";
export const GET = () => new Response(JSON.stringify({ updated: UPDATED, jobs: JOBS }), { headers: { "Content-Type": "application/json" } });
