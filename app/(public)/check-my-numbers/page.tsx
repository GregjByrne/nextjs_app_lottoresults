import { Checker } from "@/components/public/checker/checker";
import { pageMetadata } from "@/lib/seo"; // <- adjust to your pageMetadata path

export const metadata = pageMetadata({
  title: "Check My Irish Lotto Numbers",
  description: "See how your Irish Lotto numbers would have done in every draw, with your best result ever and how it compares with chance.",
  path: "/check-my-numbers",
});

export default function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  return <Checker game="lotto" searchParams={searchParams} />;
}
