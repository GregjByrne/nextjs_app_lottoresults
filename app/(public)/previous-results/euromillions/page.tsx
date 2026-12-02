import AdBanner from "@/components/public/googlead/fixedAd";
import PreviousResults from "@/components/public/previous/previousResults";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";

export const metadata = pageMetadata({
  title: "Previous EuroMillions Results",
  description: "Past EuroMillions numbers for every draw date.",
  path: "/previous-results/euromillions",
});

export default function Page({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  return (
    <>
    <div className="py-4 mt-1 space-y-3 text-sm text-gray-200 border-b border-gray-300/10">
        <p>
          Every EuroMillions draw we hold on record, newest first, going back to 2008. Each result shows the five main
          numbers and the two Lucky Stars, and you can switch between the main draw and the EuroMillions Plus draw.
          The Lucky Stars pool has changed over the years (nine, then eleven, then twelve stars), so older draws
          can only show the stars that were available at the time.
        </p>
        <p>
          Looking for the latest draw? See the <Link href="/euromillions-results" className="underline">latest EuroMillions results</Link>.
          To see which numbers have come up most, visit our <Link href="/euromillions-statistics" className="underline">EuroMillions statistics</Link>,
          or test your own numbers across every draw with <Link href="/check-my-numbers/euromillions" className="underline">Check my numbers</Link>.
        </p>
      </div>
      <PreviousResults 
        game="euromillions" 
        searchParams={searchParams} 
        ad={<AdBanner adSlot="6414138135" adFormat="auto" dataFullWidthResponsive={ true} />} />
    </>
  );
}