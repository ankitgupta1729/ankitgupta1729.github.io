import { SITE } from "../consts";
const base = SITE.url.replace(/\/$/, "");
export const FEEDS = { daily: `${base}/daily.xml`, weekly: `${base}/weekly.xml`, articles: `${base}/rss.xml` };
/** Blogtrottr turns any feed into email. Readers sign up, confirm and unsubscribe with it directly. */
export const byEmail = (feed: string) => `https://blogtrottr.com/?subscribe=${encodeURIComponent(feed)}`;
export const byFeedly = (feed: string) => `https://feedly.com/i/subscription/feed/${encodeURIComponent(feed)}`;
export const byInoreader = (feed: string) => `https://www.inoreader.com/?add_feed=${encodeURIComponent(feed)}`;
