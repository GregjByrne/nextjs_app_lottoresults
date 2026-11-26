import { Suspense } from "react";
import { pageMetadata } from "@/lib/seo";
import { DAILY_MILLION_STATS as S } from "@/constants/statsNav";
import ChartSkeleton from "@/components/public/stats/chartSkeleton";
import DailyMillionFrequency from "@/components/public/stats/dailyMillionFrequency";
import AdBanner from "@/components/public/googlead/fixedAd";
import { statsPageCopy } from "@/constants/statsCopy";

export const metadata = pageMetadata({
  title: "Daily Million Number Frequency",
  description: "How often each Daily Million main and bonus number has been drawn, with the range chance alone would produce.",
  path: `${S.base}/number-frequency`,
});

export default function Page() {
  const c = statsPageCopy("dailymillion", "number-frequency");
  return (
    <>
      <h1 className="text-2xl font-bold text-white">Daily Million Number Frequency</h1>
      <p className="text-sm py-4 mt-1 text-gray-200">{c.intro}</p>
       {/* <!-- AdId001_lottoresults --> */}
      <AdBanner adSlot="6414138135" adFormat="auto" dataFullWidthResponsive={ true} />
      <Suspense fallback={<ChartSkeleton />}>
        <DailyMillionFrequency lottoCatId={11} label="9pm draw" />
      </Suspense>
      {/* <!-- AdId001_lottoresults --> */}
      <AdBanner adSlot="6414138135" adFormat="auto" dataFullWidthResponsive={ true} />
      <Suspense fallback={<ChartSkeleton />}>
        <DailyMillionFrequency lottoCatId={15} label="2pm draw" />
      </Suspense>
      <h2 className="font-bold text-white">How this is calculated</h2> 
        {c.how.map(t => <p className="text-sm py-4 mt-1 text-gray-200" key={t}>{t}</p>)}
      <h2 className="font-bold text-white">How to read it</h2>      
        {c.read.map(t => <p className="text-sm py-4 mt-1 text-gray-200" key={t}>{t}</p>)}
    </>
  );
}