import type { MetadataRoute } from "next";
import {
  IRISH_LOTTO_STATS,
  EUROMILLIONS_STATS,
  DAILY_MILLION_STATS,
  type StatsSection,
} from "@/constants/statsNav";
import { PREVIOUS_GAMES, type GameKey } from "@/constants/previousResults";
import { CHECKER_HREF } from "@/constants/checker";
import { getLatestDrawDates } from "@/lib/results/latestDrawDates";
import { getSitemapArticles } from "@/lib/news/news";
import { connection } from "next/server";

const BASE = "https://irish-lotto-results.ie";

const GAMES: { key: GameKey; results: string; stats: StatsSection }[] = [
  { key: "lotto", results: "/", stats: IRISH_LOTTO_STATS },
  { key: "euromillions", results: "/euromillions-results", stats: EUROMILLIONS_STATS },
  { key: "dailymillion", results: "/daily-million-results", stats: DAILY_MILLION_STATS },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();
  const [draws, articles] = await Promise.all([getLatestDrawDates(), getSitemapArticles()]);
  const at = (iso: string | null | undefined) => (iso ? new Date(iso) : undefined);

  // results, statistics, previous-results and check-my-numbers pages for each game
  const gamePages: MetadataRoute.Sitemap = GAMES.flatMap(({ key, results, stats }) => {
    const lastModified = at(draws[key]);
    return [
      { url: `${BASE}${results}`, lastModified },
      { url: `${BASE}${stats.base}`, lastModified },
      ...stats.pages.map((p) => ({ url: `${BASE}${stats.base}/${p.slug}`, lastModified })),
      { url: `${BASE}${PREVIOUS_GAMES[key].href}`, lastModified },
      { url: `${BASE}${CHECKER_HREF[key]}`, lastModified },
    ];
  });

  // news list + every published article
  const latestNews = articles.reduce<string | undefined>(
    (max, a) => (!max || a.updatedAt > max ? a.updatedAt : max),
    undefined
  );
  const news: MetadataRoute.Sitemap = [
    { url: `${BASE}/lottery-news`, lastModified: at(latestNews) },
    ...articles.map((a) => ({
      url: `${BASE}/lottery-news/${a.slug}`,
      lastModified: new Date(a.updatedAt),
    })),
  ];

  const info: MetadataRoute.Sitemap = ["/about", "/contact", "/disclaimer", "/cookie-policy", "/privacy-policy"].map((p) => ({
    url: `${BASE}${p}`,
    lastModified: new Date("2026-11-24"),
  }));

  return [...gamePages, ...news, ...info];
}