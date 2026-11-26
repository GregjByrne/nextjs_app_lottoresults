import Link from "next/link";

const COLUMNS: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Irish Lotto",
    links: [
      { label: "Irish Lotto Results", href: "/" },
      { label: "Irish Lotto statistics", href: "/irish-lotto-statistics" },
      { label: "Previous results", href: "/previous-results" },
      { label: "Results Checker", href: "/check-my-numbers" },
    ],
  },
  {
    title: "EuroMillions",
    links: [
      { label: "EuroMillions Results", href: "/euromillions-results" },
      { label: "EuroMillions statistics", href: "/euromillions-statistics" },
      { label: "Previous results", href: "/previous-results/euromillions" },
      { label: "Results Checker", href: "/check-my-numbers/euromillions" },
    ],
  },
  {
    title: "Daily Million",
    links: [
      { label: "Daily Million Results", href: "/daily-million-results" },
      { label: "Daily Million statistics", href: "/daily-million-statistics" },
      { label: "Previous results", href: "/previous-results/daily-million" },
      { label: "Results Checker", href: "/check-my-numbers/daily-million" },
    ],
  },
  {
    title: "The site",
    links: [
      { label: "Lottery news", href: "/lottery-news" },
      { label: "About us", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Privacy policy", href: "/privacy-policy" },
      { label: "Cookie policy", href: "/cookie-policy" },
      { label: "Disclaimer", href: "/disclaimer" },
    ],
  },
];

const linkClass = "text-sm text-white hover:text-blue-500 hover-underline-animation center";

export default function MainFooter() {
  return (
    <footer className="bg-[#1B3465] bg-footer-star md:bg-footer-star-tablet bg-no-repeat bg-bottom-right w-full">
      <div aria-hidden="true" className="mt-2 h-6 bg-[#1E2A3C]" />

      <div className="max-w-5xl lg:mt-12 lg:my-0 lg:mx-auto text-white">
        <nav
          aria-label="Footer"
          className="flex flex-col items-center lg:items-stretch lg:flex-row lg:gap-7 lg:pb-10 pb-4 border-b"
        >
          {COLUMNS.map((col) => (
            <div key={col.title} className="w-full text-center lg:text-left lg:w-56 grow">
              <p className="font-montserrat lg:font-buendia font-semibold underline underline-offset-4">
                {col.title}
              </p>
              <ul className="flex flex-col gap-2 p-4 lg:p-0 lg:mt-3">
                {col.links.map((l) => (
                  <li key={l.href} className="pl-2">
                    <Link href={l.href} className={linkClass}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="py-6 px-4 lg:px-0 text-xs text-gray-200 lg:text-left text-center space-y-3">
          <p>
            Irish Lotto Results publishes the results of the Irish Lotto, Lotto Plus 1 and 2, EuroMillions and
            Daily Million draws, together with statistics worked out from the draws we have on record. We are an
            independent website and are not affiliated with, or endorsed by, the National Lottery or Premier
            Lotteries Ireland.
          </p>
          <p>
            Results are provided for information only. Please check them against the official National Lottery
            results before making a claim. We take care to keep them accurate and up to date, but we cannot accept
            responsibility for errors, delays or omissions. You must be 18 or over to play. If gambling is causing
            you problems, free, confidential support is available at{" "}
            <a
              href="https://www.gamblingcare.ie"
              rel="noopener noreferrer"
              target="_blank"
              className="underline hover:text-blue-300"
            >
              gamblingcare.ie
            </a>
            .
          </p>
          <p>© 2026 Conuresites</p>
        </div>
      </div>

      <div aria-hidden="true" className="h-2 bg-[#1E2A3C]" />
    </footer>
  );
}