import Link from "next/link";
import { Suspense } from "react";
import { pageMetadata } from "@/lib/seo";
import { DAILY_MILLION_STATS as S } from "@/constants/statsNav";
import DrawTypicality from "@/components/public/stats/drawTypicality";
import ChartSkeleton from "@/components/public/stats/chartSkeleton";
import AdBanner from "@/components/public/googlead/fixedAd";

export const metadata = pageMetadata({
  title: "Daily Million Statistics",
  description: "Explore live Daily Million statistics for both 2pm & 9pm draws. Track number frequencies, hot/cold numbers, frequent pairs, and draw typicality analysis.",
  path: S.base, 
});


export default function DailyMillionStatisticsHub() {
  return (
    <>
      <h1 className="text-2xl font-bold text-white">{S.gameName} Statistics</h1>
      <div className="py-4 mt-1 space-y-3 text-sm text-gray-200">
        <p>
          These pages look at every Daily Million draw we have on record and show what the numbers have actually done.
          The 9pm and 2pm draws are analysed separately. For each you can see how often every number has been drawn
          compared with what chance would produce, which numbers have come up most and least over recent draws, which
          numbers tend to be drawn together, and how typical the latest draw was compared with 200,000 simulated fair
          draws.
        </p>
        <p>
          Every Daily Million draw is random. Each combination of six numbers from 1 to 39, plus a bonus number, is
          equally likely, and no number is ever &quot;due&quot;. The differences you will see between numbers are what
          chance produces, so these statistics are for interest and not a system for picking numbers. The number pool
          has stayed at 1 to 39 since September 2012 for the 9pm draws, and April 2016 for the 2pm draws, 
          so every draw in each series is counted. The Daily Million Plus draws are not included.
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
        <DrawTypicality lottoCatId={11} label="Daily Million 9pm" />
      </Suspense>
    </>
  );
}