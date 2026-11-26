import Link from "next/link";
import LegalPage from "@/components/public/legalPage/legalPage";
import { SITE } from "@/constants/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How Irish Lotto Results collects, uses and protects personal information.",
  path: "/privacy-policy",
});

export default function Page() {
  return (
    <LegalPage title="Privacy policy" updated={SITE.legalUpdated}>
      <p>
        This policy explains what personal information {SITE.name} collects, why, and what your rights are. We
        process personal data in line with the EU General Data Protection Regulation (GDPR) and, for visitors in the
        UK, the UK GDPR.
      </p>

      <h2>1. Who we are</h2>
      <p>
        {SITE.name} is operated by {SITE.operator}, {SITE.country}, which is the data controller for the information
        described here. You can contact us at <a href={`mailto:${SITE.email}`}>{SITE.email}</a> or through our{" "}
        <Link href="/contact">contact page</Link>.
      </p>

      <h2>2. Information we collect</h2>
      <ul>
        <li>
          <strong>Emails you send us.</strong> If you write to us, we receive your name (if you give it), your email
          address and whatever you put in your message.
        </li>
        <li>
          <strong>Technical data collected automatically.</strong> When you visit the site, our server and our
          security provider record technical information such as your IP address, browser type and version, device
          and operating system, the pages requested, and the date and time.
        </li>
        <li>
          <strong>Cookies and similar technologies</strong> used for advertising. See the next sections and our{" "}
          <Link href="/cookie-policy">cookie policy</Link>.
        </li>
      </ul>
      <p>
        You do not need an account to use the site, and we do not collect payment details. The site is not directed at
        anyone under 18, and we do not knowingly collect information from children.
      </p>

      <h2>3. Why we use it, and our legal basis</h2>
      <table>
        <thead>
          <tr>
            <th>Information</th>
            <th>What we use it for</th>
            <th>Legal basis</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Emails you send us</td>
            <td>Replying to you and keeping a record of corrections or requests</td>
            <td>Legitimate interests (dealing with enquiries about the site)</td>
          </tr>
          <tr>
            <td>IP address and technical logs</td>
            <td>Keeping the site secure and running, and blocking abuse</td>
            <td>Legitimate interests (security and reliable operation)</td>
          </tr>
          <tr>
            <td>Advertising cookies</td>
            <td>Showing and measuring adverts, and personalising them where you agree</td>
            <td>Consent</td>
          </tr>
        </tbody>
      </table>

      <h2>4. Advertising and Google</h2>
      <p>
        We show adverts provided by Google AdSense to help cover the cost of running the site. Third-party vendors,
        including Google, use cookies to serve ads based on your previous visits to this and other websites. Google&rsquo;s
        use of advertising cookies enables it and its partners to serve ads to you based on your visit to our site
        and/or other sites on the internet.
      </p>
      <p>
        Where the law requires it, such as in the EEA and the UK, we ask for your consent before advertising cookies
        are used. You can opt out of personalised advertising at{" "}
        <a href="https://adssettings.google.com" rel="noopener noreferrer" target="_blank">
          Google Ads Settings
        </a>
        . You can read how Google uses information from sites that use its services at{" "}
        <a href="https://policies.google.com/technologies/partner-sites" rel="noopener noreferrer" target="_blank">
          policies.google.com/technologies/partner-sites
        </a>
        .
      </p>
      <p>
        We do not sell, rent or trade personal information. We do not currently run affiliate marketing or earn
        commission from any gambling operator.
      </p>

      <h2>5. Who else handles information</h2>
      <p>
        We use service providers to run the site: a LetsHost for our server, Cloudflare, and AWS S3 which provides
        security, performance, storage for images, and database backups. They process information on our behalf, such as technical data
        when you load a page. Google, as described above, handles advertising data under its own policies.
      </p>
      <p>
        Some of these providers may process information outside the European Economic Area or the UK, including in the
        United States. Where that happens, we rely on safeguards such as the European Commission&rsquo;s Standard
        Contractual Clauses or an adequacy decision.
      </p>

      <h2>6. How long we keep it</h2>
      <ul>
        <li>Emails: for as long as needed to deal with your enquiry, and for up to 24 months after our last contact, unless you ask us to delete them sooner.</li>
        <li>Server and security logs: for up to 90 days, unless needed to investigate a security problem.</li>
        <li>Advertising cookies: for the period set by Google or your browser.</li>
      </ul>

      <h2>7. Your rights</h2>
      <p>If you are in the EU, the EEA or the UK, you have the right to:</p>
      <ul>
        <li>ask for a copy of the personal data we hold about you;</li>
        <li>ask us to correct inaccurate or incomplete data;</li>
        <li>ask us to delete your data, in the circumstances the law provides for;</li>
        <li>ask us to restrict our use of your data, or object to uses based on legitimate interests;</li>
        <li>withdraw your consent at any time, where we rely on it.</li>
      </ul>
      <p>
        To use any of these rights, email <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. We will reply within one
        month. To withdraw your consent to advertising cookies, clear the cookies and site data for this website in
        your browser, and you will be asked again; you can also turn off personalised ads in Google Ads Settings.
      </p>

      <h2>8. Complaints</h2>
      <p>
        If you think we have handled your information unlawfully, you can complain to the supervisory authority. In
        Ireland that is the{" "}
        <a href="https://www.dataprotection.ie" rel="noopener noreferrer" target="_blank">
          Data Protection Commission
        </a>
        . In the UK it is the{" "}
        <a href="https://ico.org.uk" rel="noopener noreferrer" target="_blank">
          Information Commissioner&rsquo;s Office
        </a>
        , and elsewhere in the EU it is your local data protection authority. We would be glad to try to put things
        right first.
      </p>

      <h2>9. Changes to this policy</h2>
      <p>
        We may update this policy from time to time. The date at the top shows when it was last revised.
      </p>
    </LegalPage>
  );
}