export const SITE = {
  name: "Irish Lotto Results",
  url: "https://irish-lotto-results.ie",
  operator: "Conuresites",
  country: "Ireland",
  email: "conuresites@live.ie",
  aboutOperator: "Our dedicated team is committed to collecting and publishing accurate, up-to-date Irish Lottery results. Our database of winning numbers dates back to 2006, giving you a comprehensive historical record to explore. Drawing on extensive experience in the lottery industry, we provide reliable statistics and analysis for players who want to take a more informed approach to choosing their numbers. Please note that lottery draws are entirely random, and this information is offered solely to enhance your enjoyment of the game.",
  legalUpdated: "24 November 2026",
  officialSite: "https://www.lottery.ie",
  supportName: "GamblingCare.ie",
  supportUrl: "https://www.gamblingcare.ie",
};

// Stops a production build from shipping with the placeholders still in place
if (
  process.env.NODE_ENV === "production" &&
  (SITE.email.startsWith("REPLACE") || SITE.aboutOperator.startsWith("REPLACE"))
) {
  throw new Error("Fill in SITE.email and SITE.aboutOperator in constants/site.ts before building.");
}