import { CATEGORIES } from "../consts";

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(date);
}

export function readingTime(text: string): number {
  const words = text.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

export function categoryBySlug(slug: string) {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function categoryName(slug: string): string {
  return categoryBySlug(slug)?.name ?? slug;
}

/** Markdown/MDX source to plain text, keeping LaTeX so maths survives in search and chat. */
export function plain(md: string): string {
  return md
    .replace(/<style[\s\S]*?<\/style>/g, " ")
    .replace(/<Quiz[\s\S]*?\/>/g, " ")
    .replace(/<(?:YouTube|Figure)[\s\S]*?\/>/g, " ")
    .replace(/<svg[\s\S]*?<\/svg>/g, " ")
    .replace(/```\w*\n?/g, " ")
    .replace(/<\/?[A-Za-z][^>]*>/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/\\\$/g, "USD ").replace(/^\s*[-*+>]\s+/gm, "").replace(/^\s*\d+\.\s+/gm, "").replace(/^\s*\|?[-:| ]{4,}\|?\s*$/gm, " ").replace(/\|/g, " ")
    .replace(/\*\*|__|`/g, "").replace(/(^|\s)[*_]([^*_\n]+)[*_](?=[\s.,;:!?)]|$)/g, "$1$2").replace(/^#+\s*/gm, "")
    .replace(/\s+/g, " ").trim();
}
