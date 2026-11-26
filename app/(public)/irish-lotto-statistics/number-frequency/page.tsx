import { Suspense } from "react";
import { pageMetadata } from "@/lib/seo";
import { IRISH_LOTTO_STATS as S } from "@/constants/statsNav";
import LottoFrequency from "@/components/public/stats/lottoFrequency";
import ChartSkeleton from "@/components/public/stats/chartSkeleton";
import AdBanner from "@/components/public/googlead/fixedAd";
import { statsPageCopy } from "@/constants/statsCopy"; 

export const metadata = pageMetadata({
  title: "Irish Lotto Number Frequency",
  description: "How often each Irish Lotto main and bonus number has been drawn, with the range chance alone would produce.",
  path: `${S.base}/number-frequency`,
});

export default function Page() {
  const c = statsPageCopy("lotto", "number-frequency");
  return (
    <>
      <h1 className="text-2xl font-bold text-white">Irish Lotto Number Frequency</h1>
      <p className="text-sm py-4 mt-1 text-gray-200">{c.intro}</p>

      {/* <!-- AdId001_lottoresults --> */}
      <AdBanner adSlot="6414138135" adFormat="auto" dataFullWidthResponsive={ true} />
      <Suspense fallback={<ChartSkeleton />}>
        <LottoFrequency />
      </Suspense>
      <h2 className="font-bold text-white">How this is calculated</h2> 
        {c.how.map(t => <p className="text-sm py-4 mt-1 text-gray-200" key={t}>{t}</p>)}
      <h2 className="font-bold text-white">How to read it</h2>      
        {c.read.map(t => <p className="text-sm py-4 mt-1 text-gray-200" key={t}>{t}</p>)}
    </>
  );
}