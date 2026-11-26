import Link from "next/link";
import { Suspense } from "react";
import { pageMetadata } from "@/lib/seo";
import { IRISH_LOTTO_STATS as S } from "@/constants/statsNav";
import DrawTypicality from "@/components/public/stats/drawTypicality";
import ChartSkeleton from "@/components/public/stats/chartSkeleton";
import AdBanner from "@/components/public/googlead/fixedAd";

export const metadata = pageMetadata({
  title: "Irish Lotto Statistics",
  description: "Irish Lotto statistics from every draw: number frequency, hot and cold numbers, frequent pairs and how typical each draw was.",
  path: S.base,
});

export default function IrishLottoStatisticsHub() {
  return (
    <>
      <h1 className="text-2xl font-bold text-white">{S.gameName} Statistics</h1>
      <div className="py-4 mt-1 space-y-3 text-sm text-gray-200">
          <p>
            These pages look at every Irish Lotto draw we have on record, going back to 2006, and show what the numbers
            have actually done. You can see how often each number has been drawn compared with what chance would produce,
            which numbers have come up most and least over recent draws, which numbers tend to be drawn together, and how
            typical the latest draw was compared with 200,000 simulated fair draws.
          </p>
          <p>
            Every Lotto draw is random. Each combination is equally likely, and no number is ever &quot;due&quot;. The
            differences you will see between numbers are what chance produces, so these statistics are for interest and
            not a system for picking numbers. The main number pool changed from 45 to 47 balls in September 2015 and back
            to 45 in September 2026, so each page says which draws it covers.
          </p>
      </div>

      <ul className="mt-3 grid gap-3 md:grid-cols-2">
        {S.pages.map((p) => (
          <li key={p.slug}>
            <Link
              href={`${S.base}/${p.slug}`}
              className="block h-full rounded-md border border-gray-400 bg-white p-4 shadow hover:bg-indigo-50"
            >
              <h2 className="text-lg font-semibold text-gray-900">{p.title}</h2>
              <p className="mt-1 text-sm text-gray-700">{p.description}</p>
            </Link>
          </li>
        ))}
      </ul>
      {/* <!-- AdId001_lottoresults --> */}
      <AdBanner adSlot="6414138135" adFormat="auto" dataFullWidthResponsive={ true} />
      <Suspense fallback={<ChartSkeleton height="h-72" />}>
        <DrawTypicality lottoCatId={1} label="Irish Lotto" />
      </Suspense>
    </>
  );
}

