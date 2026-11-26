// Page copy for every statistics sub-page. Each page shows `intro`, then a
// "How this is calculated" section (`how`) and a "How to read it" section (`read`).
// Anything in [SQUARE BRACKETS] must be filled in / confirmed against your code before publishing.

export type StatsPageKey = "number-frequency" | "hot-and-cold-numbers" | "frequent-pairs" | "draw-typicality";
export type GameCopyKey = "lotto" | "euromillions" | "dailymillion";
export type PageCopy = { intro: string; how: string[]; read: string[] };

type Facts = {
  name: string;        // "Irish Lotto"
  since: string;       // first year of data
  mainDesc: string;    // what is drawn
  pool: string;        // pool wording incl. rule changes
  extra: string;       // bonus / Lucky Stars sentence
  extraName: string;   // "bonus number" | "Lucky Star"
  scope: string;       // which draws are analysed
  eraNote: string;     // how rule changes are handled in frequency
  windowFor: string;   // hot/cold window description
};

const FACTS: Record<GameCopyKey, Facts> = {
  lotto: {
    name: "Irish Lotto",
    since: "2006",
    mainDesc: "six main numbers and a bonus number",
    pool: "The pool was 45 numbers until September 2015, 47 numbers until September 2026, and is 45 numbers again from 5 September 2026",
    extra: "The bonus number is a seventh ball drawn from the same pool as the main numbers",
    extraName: "bonus number",
    scope: "The main Lotto draw is analysed, Plus draws are not included",
    eraNote: "Because the pool changed, each number is compared with the total expected from the rules in force on each draw's date. Numbers 46 and 47 are only counted against draws from the 47-number era, when they could be drawn.",
    windowFor: "based on all draws under the current ruleset since September 2026, when the main pool returned to 45 numbers, ignoring Plus draws",
  },
  euromillions: {
    name: "EuroMillions",
    since: "2008",
    mainDesc: "five main numbers from 1 to 50 and two Lucky Stars",
    pool: "The Lucky Stars pool has changed twice: nine stars until 5 May 2011, eleven until 26 September 2016, and twelve since then",
    extra: "Lucky Star figures use only draws from the current 12-star era, so they compare like with like",
    extraName: "Lucky Star",
    scope: "The main EuroMillions draw is analysed, the Plus draw is not included",
    eraNote: "The main numbers have always come from 1 to 50, so every draw counts for every main number. The Lucky Star pool has changed (see above), so star totals use only the current 12-star era.",
    windowFor: "based on all draws under the current ruleset since September 2016, when the Lucky Star pool was expanded to 12 stars, ignoring Plus draws",
  },
  dailymillion: {
    name: "Daily Million",
    since: "2012 for the 9pm, and 2016 for the 2pm",
    mainDesc: "six main numbers from 1 to 39 and a bonus number",
    pool: "The pool has been 39 numbers throughout",
    extra: "The bonus number is a seventh ball drawn from the same 39",
    extraName: "bonus number",
    scope: "The 9pm and 2pm draws are analysed separately, and Plus draws are not included",
    eraNote: "Every draw therefore counts for every number.",
    windowFor: "based on all draws since September 2012 for the 9pm, and April 2016 for the 2pm Daily Million draws, ignoring Plus draws",
  },
};

export function statsPageCopy(game: GameCopyKey, page: StatsPageKey): PageCopy {
  const f = FACTS[game];
  const caveat = `Every ${f.name} draw is random, each combination is equally likely, and no number is ever "due". These figures describe the past; they cannot predict the next draw.`;

  switch (page) {
    case "number-frequency":
      return {
        intro: `How many times has each ${f.name} number been drawn since ${f.since}, and how does that compare with what chance would produce? Pick a number to see its total, its expected total and the difference.`,
        how: [
          `For every number we count the draws in which it appeared. ${f.pool}. ${f.eraNote}`,
          `The expected figure is the number of draws multiplied by the chance of that number being drawn in a single draw. ${f.extra}. ${f.scope}.`,
        ],
        read: [
          `"Vs expected" is simply the number's actual total minus its expected total. Positive means it has been drawn more often than average, negative less often. Over hundreds of draws, differences of a dozen or so either way are normal.`,
          caveat,
        ],
      };
    case "hot-and-cold-numbers":
      return {
        intro: `Which ${f.name} numbers have been drawn most and least often over ${f.windowFor}? A "hot" number is one that has appeared often recently, a "cold" number one that has not.`,
        how: [
          `We count how many times each number appeared in the most recent ${f.windowFor} and rank them from most to least.`,
          `Hot and cold are labels for recent history. They are not a measure of how likely a number is next time, and the window is deliberately short so you can see how quickly rankings change.`,
        ],
        read: [
          `Over a short window, some numbers will always appear several times and others not at all. That is what random draws look like, and the ranking will usually reshuffle within a few draws.`,
          caveat,
        ],
      };
    case "frequent-pairs":
      return {
        intro: `Choose any ${f.name} number to see which numbers have been drawn alongside it most and least often, set against what chance would produce.`,
        how: [
          `For your chosen number we find every draw it appeared in and count how often each other number appeared in the same draw. Counts are compared with the figure chance would produce. ${f.scope}.`,
          `With ${f.mainDesc} per draw, hundreds of pairings are possible, and some will always stand out. The most and least frequent partners shown are the extremes of that spread.`,
        ],
        read: [
          `A pair that has appeared together 24 times when 18 would be expected is not meaningful. With this many pairs, a few outliers are guaranteed even when every draw is perfectly fair.`,
          caveat,
        ],
      };
    case "draw-typicality":
      return {
        intro: `How typical was the latest ${f.name} draw? We measure five features of its main numbers and compare them with 200,000 simulated fair draws, then combine the results into a score from 0 to 100.`,
        how: [
          `We take the main numbers of the latest draw (the bonus number or Lucky Stars are not included) and measure five features: the total of the numbers, the spread (highest minus lowest), the number of consecutive pairs, the odd/even split and the low/high split. For each feature we work out how common that result is among 200,000 randomly simulated draws, generated under the rules that applied on the draw's date.`,
          `The five results are averaged into one typicality score. The score is the share of simulated draws that are less typical than the real one, so a score of 70 means the draw was more typical than 70% of random draws. Scores of 80 or more are described as very typical, 20 to 79 as ordinary, 5 to 19 as slightly unusual and below 5 as unusual. Each feature also carries its own tag, such as "uncommon" or "rare", showing how unusual that single measure was.`,
        ],
        read: [
          `A low score does not mean anything went wrong. By construction, about 1 in 20 fair draws scores below 5, and a fair draw can be unusual on one measure, such as a very low total or two consecutive numbers, and still be exactly as likely as any other combination.`,
          `The score describes the shape of the numbers, not their chance of coming up. ${caveat}`,
        ],
      };
  }
}
