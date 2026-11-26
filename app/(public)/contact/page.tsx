import LegalPage from "@/components/public/legalPage/legalPage";
import { SITE } from "@/constants/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact Us",
  description: "How to contact Irish Lotto Results about a result, a correction or a privacy request.",
  path: "/contact",
});

export default function Page() {
  return (
    <LegalPage title="Contact us">
      <p>
        Email us at <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. We aim to reply within a few working days.
      </p>

      <h2>What to contact us about</h2>
      <ul>
        <li>A result that looks wrong or is missing. Please tell us the game, the draw date and what you saw.</li>
        <li>A question about a page or how a statistic is worked out.</li>
        <li>
          A privacy request, such as asking what information we hold about you or asking us to delete it. See our{" "}
          <a href="/privacy-policy">privacy policy</a>.
        </li>
      </ul>

      <h2>What we cannot help with</h2>
      <p>
        We do not run the lottery and cannot help with tickets, prize claims or complaints about a draw. For those,
        please contact the{" "}
        <a href={SITE.officialSite} rel="noopener noreferrer" target="_blank">
          National Lottery
        </a>{" "}
        directly. We also cannot give advice on choosing numbers.
      </p>

      <p>
        {SITE.name} is operated by {SITE.operator}, {SITE.country}.
      </p>
    </LegalPage>
  );
}