import Link from "next/link";
import LegalPage from "@/components/public/legalPage/legalPage";
import { SITE } from "@/constants/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Us",
  description: "Who runs Irish Lotto Results, where our results come from and how our statistics are worked out.",
  path: "/about",
});

export default function Page() {
  return (
    <LegalPage title={`About ${SITE.name}`}>
      <p>
        {SITE.name} is an independent website that publishes the results of the Irish Lotto (including Lotto Plus 1
        and Lotto Plus 2), EuroMillions and Daily Million draws, together with statistics worked out from every draw
        we have on record.
      </p>

      <h2>Who runs this site</h2>
      <p>{SITE.aboutOperator}</p>
      <p>
        The site is operated by {SITE.operator}, {SITE.country}. You can reach us on the{" "}
        <Link href="/contact">contact page</Link>.
      </p>

      <h2>Where the results come from</h2>
      <p>
        Results are taken from the official National Lottery results and kept in our own database. Our archive of past
        draws goes back as far as 2006, depending on the game, and was built up over the years from the official
        lottery website. Please always check your numbers against the{" "}
        <a href={SITE.officialSite} rel="noopener noreferrer" target="_blank">
          official National Lottery website
        </a>{" "}
        before making a claim. If you spot a mistake, tell us and we will correct it.
      </p>

      <h2>How the statistics work</h2>
      <ul>
        <li>
          <strong>Number frequency:</strong> for each number we work out how often chance would be expected to draw
          it (the number of draws multiplied by the numbers picked, divided by the size of the pool) and show a band
          of two standard deviations either side. A few numbers will always sit outside that band by chance alone.
        </li>
        <li>
          <strong>Hot and cold numbers:</strong> the numbers drawn most and least over the last 50, 100 and 365
          draws, compared with thousands of simulated fair draws, so you can see whether a streak is unusual or just
          what chance produces.
        </li>
        <li>
          <strong>Frequent pairs:</strong> how often two numbers have been drawn together, compared with what chance
          would be expected to give.
        </li>
        <li>
          <strong>Draw typicality:</strong> the latest draw is scored on five measures (the total of the numbers,
          their spread, consecutive numbers, odd and even split, and low and high split) and compared with 200,000
          simulated fair draws.
        </li>
      </ul>
      <p>
        When a game&rsquo;s rules change, for example the Irish Lotto moving between 45 and 47 balls, we only
        combine draws played under comparable rules, and each page says which draws it covers.
      </p>

      <h2>What the statistics cannot do</h2>
      <p>
        Every draw is random and independent. No number is ever &ldquo;due&rdquo;, and nothing on this site can
        predict a future draw. The statistics describe the past, and are here for interest.
      </p>

      <h2>Corrections</h2>
      <p>
        If a result or a statistic looks wrong, please <Link href="/contact">contact us</Link> with the game, the
        draw date and what you saw. We will check it against the official results and correct it promptly.
      </p>

      <h2>Independence and advertising</h2>
      <p>
        We are not affiliated with, or endorsed by, the National Lottery or Premier Lotteries Ireland. We do not sell
        tickets, take bets or promote gambling operators. The site may carry advertising, which helps cover running
        costs. Advertising has no influence on the results or statistics we publish. See our{" "}
        <Link href="/cookie-policy">cookie policy</Link> and <Link href="/privacy-policy">privacy policy</Link>{" "}
        for how that works.
      </p>
    </LegalPage>
  );
}