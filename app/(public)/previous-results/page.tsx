import AdBanner from "@/components/public/googlead/fixedAd";
import PreviousResults from "@/components/public/previous/previousResults";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";

export const metadata = pageMetadata({
  title: "Previous Irish Lotto Results",
  description: "Past Irish Lotto, Lotto Plus 1 and Lotto Plus 2 numbers for every draw date.",
  path: "/previous-results",
});

export default function Page({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  return(
    <>
      <div className="py-4 mt-1 space-y-3 text-sm text-gray-200 border-b border-gray-300/10">
        <p>
          Every Irish Lotto draw we hold on record, newest first, going back to 2006. Each result shows the six main
          numbers and the bonus number, and you can switch between the main Lotto draw, Lotto Plus 1 and Lotto Plus 2.
          The number pool has changed over the years: 45 numbers until September 2015, 47 numbers until September 2026,
          and 45 numbers again from 5 September 2026, so the highest numbers only appear in draws from the 47-number era.
        </p>
        <p>
          Looking for the latest draw? See the <Link href="/" className="underline">latest Irish Lotto results</Link>.
          To see which numbers have come up most, visit our <Link href="/irish-lotto-statistics" className="underline">Irish Lotto statistics</Link>,
          or test your own numbers across every draw with <Link href="/check-my-numbers" className="underline">Check my numbers</Link>.
        </p>
      </div>
      <PreviousResults 
        game="lotto" 
        searchParams={searchParams}
        ad={<AdBanner adSlot="6414138135" adFormat="auto" dataFullWidthResponsive={ true} />}
      />
    </>
  );
}