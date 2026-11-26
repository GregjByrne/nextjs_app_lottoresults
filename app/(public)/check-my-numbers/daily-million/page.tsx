import { Checker } from "@/components/public/checker/checker";
import { pageMetadata } from "@/lib/seo"; // <- adjust to your pageMetadata path

export const metadata = pageMetadata({
  title: "Check My Daily Million Numbers",
  description: "See how your Daily Million numbers would have done in every draw, compared with chance.",
  path: "/check-my-numbers/daily-million",
});

export default function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  return <Checker game="dailymillion" searchParams={searchParams} />;
}
