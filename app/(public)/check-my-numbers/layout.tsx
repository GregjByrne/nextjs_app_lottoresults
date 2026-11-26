import type { ReactNode } from "react";
import PreviousNav from "@/components/public/previous/previousNav";
import { CHECKER_NAV } from "@/constants/checker";

export default function CheckLayout({ children }: { children: ReactNode }) {
  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-6 space-y-6">
      <h1 className="text-2xl font-bold text-white">Check my numbers</h1>
      <p className="text-sm text-gray-200">
        Enter your numbers to see how they would have performed in every draw we hold, from Irish Lotto and EuroMillions to Daily Million.
        It is a bit of fun and a reality check: it shows your best-ever result and how often each match level came up compared with chance.
      </p>
      <PreviousNav items={CHECKER_NAV} label="Check my numbers by game" />
      {children}
      <section className="space-y-3 text-sm text-gray-200">
        <h2 className="text-lg font-semibold text-white">How it works</h2>
        <p>We compare your numbers with the main numbers of every stored draw, and with the bonus number or Lucky Stars where the game has them. Each draw is checked against the rules that applied on its date, such as the Irish Lotto pool of 47 numbers used between September 2015 and September 2026.</p>
        <p>The “expected by chance” column is calculated from those rules, not from the results, so you can see whether your numbers did better or worse than luck alone would suggest. Over many draws they almost always land close to it, whichever numbers you choose.</p>
        <p>We show match levels, not prize amounts. For prizes, see the official results at the operator’s website. Please play responsibly — 18+ only; support is at gamblingcare.ie.</p>
      </section>
    </main>
  );
}
