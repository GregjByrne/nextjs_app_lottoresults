import Link from "next/link";
import LegalPage from "@/components/public/legalPage/legalPage";
import { SITE } from "@/constants/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Cookie Policy",
  description: "Which cookies and similar technologies Irish Lotto Results uses, and how to control them.",
  path: "/cookie-policy",
});

export default function Page() {
  return (
    <LegalPage title="Cookie policy" updated={SITE.legalUpdated}>
      <p>
        Cookies are small files that a website stores on your device. Similar technologies, such as local storage,
        do the same job. This page explains what {SITE.name} uses them for. For how we handle personal information
        more generally, see our <a href="/privacy-policy">privacy policy</a>.
      </p>

      <h2>What we use</h2>
      <ul>
        <li>
          <strong>Advertising (Google AdSense).</strong> We show adverts supplied by Google. Google and its partners
          may use cookies and similar technologies to show and measure adverts and, with your consent, to personalise
          them. Where the law requires it (for example in the EEA and the UK), we ask for your consent before these
          are used.
        </li>
        <li>
          <strong>Your consent choice.</strong> When you answer our consent message, your choice is stored on your
          device so we do not ask you again on every page.
        </li>
        <li>
          <strong>Security and performance.</strong> Our website sits behind Cloudflare, which may set a cookie to
          protect the site from automated traffic and abuse.
        </li>
      </ul>
      <p>
        We do not use cookies to build a profile of you ourselves. Only the site administrator signs in, so ordinary
        visitors are not given sign-in cookies.
      </p>

      <h2>Managing cookies</h2>
      <ul>
        <li>
          You can block or delete cookies in your browser settings. Clearing the cookies and site data for this
          website also clears your consent choice, and you will be asked again.
        </li>
        <li>
          You can manage personalised advertising from Google at{" "}
          <a href="https://adssettings.google.com" rel="noopener noreferrer" target="_blank">
            adssettings.google.com
          </a>
          , and learn more about how Google uses information from sites that use its services at{" "}
          <a href="https://policies.google.com/technologies/partner-sites" rel="noopener noreferrer" target="_blank">
            policies.google.com/technologies/partner-sites
          </a>
          .
        </li>
        <li>
          You can opt out of interest-based advertising from many companies at{" "}
          <a href="https://www.youronlinechoices.com" rel="noopener noreferrer" target="_blank">
            youronlinechoices.com
          </a>
          .
        </li>
      </ul>
      <p>
        Blocking some cookies will not stop the site working, but you may see adverts that are less relevant to you.
      </p>

      <h2>Changes</h2>
      <p>
        We may update this policy if our use of cookies changes. The date at the top shows when it was last revised.
        Questions? <Link href="/contact">Contact us</Link>.
      </p>
    </LegalPage>
  );
}