import AdBanner from "@/components/public/googlead/fixedAd";
import PreviousResults from "@/components/public/previous/previousResults";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";

export const metadata = pageMetadata({
  title: "Previous Daily Million Results",
  description: "Past Daily Million numbers for every draw date.",
  path: "/previous-results/daily-million",
});

export default function Page({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  return (
    <>
    <div className="py-4 mt-1 space-y-3 text-sm text-gray-200 border-b border-gray-300/10">
        <p>
          Every Daily Million draw we hold on record, newest first, going back to 2012 for the 9pm draw, and 2016 for the 2pm draw. Daily Million is drawn twice a day,
          at 2pm and 9pm, each with its own Plus draw, and you can switch between them. Every result shows the six main
          numbers (from 1 to 39) and the bonus number.
        </p>
        <p>
          Looking for the latest draw? See the <Link href="/daily-million-results" className="underline">latest Daily Million results</Link>.
          To see which numbers have come up most, visit our <Link href="/daily-million-statistics" className="underline">Daily Million statistics</Link>,
          or test your own numbers across every draw with <Link href="/check-my-numbers/daily-million" className="underline">Check my numbers</Link>.
        </p>
      </div>
      <PreviousResults 
        game="dailymillion" 
        searchParams={searchParams} 
        ad={<AdBanner adSlot="6414138135" adFormat="auto" dataFullWidthResponsive={ true} />} />
    </>
  );
}