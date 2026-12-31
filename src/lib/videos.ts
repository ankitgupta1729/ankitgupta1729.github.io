import groups from "../data/channels.json";
import moreGroups from "../data/channels-more.json";
import feed from "../data/news/videos.json";
/** Learning channels and their newest videos. The list is kept by hand; scripts/update-videos.mjs fills in the videos through the day. */
export interface Video { v: string; t: string; d: number; by: string; h: string; group: string; pick?: 1 }
const data = feed as unknown as { updated?: string; channels: Record<string, { id: string; name: string; videos: { v: string; t: string; d: number }[] }> };
export const VIDEOS_UPDATED = data.updated;
export const CHANNELS = groups.map((g) => ({ ...g, channels: g.channels.map((c) => ({ ...c, url: `https://www.youtube.com/@${c.h}`, videos: (data.channels[c.h]?.videos ?? []).map((v): Video => ({ ...v, by: c.n, h: c.h, group: g.id })) })) }));
/** Channels for the feed visitors build themselves at /channels/feed. Kept apart from the site's own list above. */
export const MORE = moreGroups.map((g) => ({ ...g, channels: g.channels.map((c) => ({ ...c, url: `https://www.youtube.com/@${c.h}`, videos: (data.channels[c.h]?.videos ?? []).map((v): Video => ({ ...v, by: c.n, h: c.h, group: g.id })) })) }));
export const CHANNEL_COUNT = CHANNELS.reduce((n, g) => n + g.channels.length, 0);
/** The newest videos, one from each channel, taking turns between subjects so that no subject fills the row. */
export function freshVideos(n: number) {
  const by = CHANNELS.map((g) => g.channels.flatMap((c) => c.videos.slice(0, 1)).sort((a, b) => b.d - a.d)), out: Video[] = [];
  for (let i = 0; out.length < n && i < 12; i++) for (const g of by) if (g[i] && out.length < n) out.push(g[i]);
  return out.sort((a, b) => b.d - a.d);
}
export const when = (d: number) => new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" }).format(d);
