import Link from "next/link";
import LegalPage from "@/components/public/legalPage/legalPage";
import { SITE } from "@/constants/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Disclaimer",
  description: "Important information about the results, statistics and links on Irish Lotto Results.",
  path: "/disclaimer",
});

export default function Page() {
  return (
    <LegalPage title="Disclaimer" updated={SITE.legalUpdated}>
      <h2>Information only</h2>
      <p>
        Everything on {SITE.name} is provided for general information and interest. It is not betting, financial or
        other professional advice.
      </p>

      <h2>Not affiliated with the National Lottery</h2>
      <p>
        We are an independent website. We are not affiliated with, authorised by or endorsed by the National Lottery
        or Premier Lotteries Ireland. Game names are used only to identify the draws whose results we report.
      </p>

      <h2>Accuracy of results</h2>
      <p>
        We take care to keep results accurate and up to date, but mistakes, delays and omissions can happen. The
        official results published by the{" "}
        <a href={SITE.officialSite} rel="noopener noreferrer" target="_blank">
          National Lottery
        </a>{" "}
        are always the definitive record. Please check your numbers against them before making any claim.
      </p>

      <h2>Statistics are not predictions</h2>
      <p>
        Lottery draws are random and each draw is independent of the last. The statistics on this site, including
        frequency, hot and cold numbers, pairs and typicality scores, describe past draws only. They cannot predict
        future draws and do not improve your chances of winning.
      </p>

      <h2>Play responsibly</h2>
      <p>
        You must be 18 or over to play. Play for fun and only with money you can afford to lose. If gambling is
        causing you problems, free, confidential support is available from{" "}
        <a href={SITE.supportUrl} rel="noopener noreferrer" target="_blank">
          {SITE.supportName}
        </a>
        .
      </p>

      <h2>Links to other sites</h2>
      <p>
        Our pages may link to other websites. We do not control them and are not responsible for their content or
        privacy practices.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        We provide this site as it is, without any guarantee. To the extent the law allows, we are not liable for any
        loss arising from your use of, or reliance on, the information on this site. Nothing in this disclaimer
        excludes any liability that cannot be excluded by law.
      </p>

      <p>
        See also our <Link href="/cookie-policy">cookie policy</Link> and{" "}
        <a href="/privacy-policy">privacy policy</a>.
      </p>
    </LegalPage>
  );
}