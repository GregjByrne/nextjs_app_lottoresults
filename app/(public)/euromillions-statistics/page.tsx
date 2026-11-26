import Link from "next/link";
import { Suspense } from "react";
import { pageMetadata } from "@/lib/seo";
import { EUROMILLIONS_STATS as S } from "@/constants/statsNav";
import DrawTypicality from "@/components/public/stats/drawTypicality";
import ChartSkeleton from "@/components/public/stats/chartSkeleton";
import AdBanner from "@/components/public/googlead/fixedAd";

export const metadata = pageMetadata({
  title: "EuroMillions Statistics",
  description: "Unlock data-driven insights with our EuroMillions statistics tracker. Analyse number frequency, hot and cold streaks, frequent pairs, and draw typicality.",
  path: S.base,
});


export default function EuroMillionsStatisticsHub() {
  return (
    <>
      <h1 className="text-2xl font-bold text-white">{S.gameName} Statistics</h1>
      <div className="py-4 mt-1 space-y-3 text-sm text-gray-200">
        <p>
          These pages look at every EuroMillions draw we have on record, going back to 2008, and show what the numbers
          have actually done. You can see how often each main number and each Lucky Star has been drawn compared with
          what chance would produce, which numbers have come up most and least over recent draws, which numbers tend to
          be drawn together, and how typical the latest draw was compared with 200,000 simulated fair draws.
        </p>
        <p>
          Every EuroMillions draw is random. Each combination of five main numbers and two Lucky Stars is equally
          likely, and no number or star is ever &quot;due&quot;. The differences you will see are what chance produces,
          so these statistics are for interest and not a system for picking numbers. The main numbers have always been
          drawn from 1 to 50, so every draw counts towards the main number figures. The Lucky Star pool has changed,
          from 9 stars to 11 in May 2011 and from 11 to 12 in September 2016. To keep the comparison fair, the Lucky
          Star figures only use draws since the current 12-star rules began in September 2016.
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
        <DrawTypicality lottoCatId={4} label="EuroMillions" />
      </Suspense>
    </>
  );
}