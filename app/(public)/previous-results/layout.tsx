import PreviousNav from "@/components/public/previous/previousNav";
import { PREVIOUS_NAV } from "@/constants/previousResults";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="container mx-auto px-4 py-6">
      <section className="relative mx-auto flex flex-col items-center justify-center pb-16 px-4 sm:pb-20 lg:pd-28 lg:px-12 max-w-5xl transition-all animate-in">
        <h1 className="mb-2 text-2xl font-bold text-white">Previous Lottery Results</h1>
        <PreviousNav items={PREVIOUS_NAV} />
        <div className="mt-4 w-full">{children}</div>
      </section>
    </div>
  );
}