import { Checker } from "@/components/public/checker/checker";
import { pageMetadata } from "@/lib/seo"; // <- adjust to your pageMetadata path

export const metadata = pageMetadata({
  title: "Check My EuroMillions Numbers",
  description: "See how your EuroMillions numbers and Lucky Stars would have done in every draw, compared with chance.",
  path: "/check-my-numbers/euromillions",
});

export default function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  return <Checker game="euromillions" searchParams={searchParams} />;
}
