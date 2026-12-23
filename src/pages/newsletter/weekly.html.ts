import { DIGESTS } from "../../lib/news"; import { doc, daily, weekly, welcome, article, SUNDAYS, ARTICLES } from "../../lib/email";
export const GET = () => new Response(doc((SUNDAYS[0] && weekly(SUNDAYS[0])) || welcome()), { headers: { "content-type": "text/html; charset=utf-8" } });
