import { DIGESTS } from "../../lib/news"; import { doc, daily, weekly, welcome, article, SUNDAYS, ARTICLES } from "../../lib/email";
export const GET = () => new Response(doc(article(ARTICLES[0])), { headers: { "content-type": "text/html; charset=utf-8" } });
