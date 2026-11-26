import type { Ruleset } from "@/constants/rulesets";

export type StoredDraw = { d: string; n: number[] }; // d = YYYY-MM-DD, n = num_1..num_7

export type Tier = {
  k: number;          // main numbers matched
  x: number;          // bonus matched (0/1) or Lucky Stars matched (0..2)
  label: string;
  actual: number;     // draws where the player's numbers matched this way
  expected: number;   // draws expected by chance, given each draw's rules
  last: string | null; // most recent draw date with this match
};

export type CheckResult = {
  analysed: number;
  since: string;
  until: string;
  tiers: Tier[];
  best: { label: string; count: number; dates: string[] } | null;
};

export type CheckInput = {
  draws: StoredDraw[];       // ascending by date
  rules: Ruleset[];
  game: Ruleset["game"];
  mainCount: number;
  extraCount: number;
  kind: "bonus" | "stars";
  main: number[];            // the player's main numbers
  stars: number[];           // the player's Lucky Stars (empty for bonus games)
};

function choose(n: number, k: number): number {
  if (k < 0 || n < 0 || k > n) return 0;
  k = Math.min(k, n - k);
  let r = 1;
  for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i;
  return r;
}

// P(exactly k of the player's `u` in-pool numbers are among the `pick` drawn from `pool`)
export function hyper(pool: number, pick: number, u: number, k: number): number {
  return (choose(u, k) * choose(pool - u, pick - k)) / choose(pool, pick);
}

function ruleFor(rules: Ruleset[], game: string, date: string): Ruleset | undefined {
  return rules.find((r) => r.game === game && date >= r.startDate && (r.endDate === null || date <= r.endDate));
}

// Chance of each (k, x) outcome for a single draw played under rule `r`
export function outcomeProbabilities(
  r: Ruleset,
  kind: "bonus" | "stars",
  main: number[],
  stars: number[]
): Map<string, number> {
  const out = new Map<string, number>();
  const u = main.filter((n) => n <= r.mainMax).length; // numbers above the pool can never match
  const s = stars.filter((n) => n <= r.extraMax).length;

  for (let k = 0; k <= r.mainCount; k++) {
    const pk = hyper(r.mainMax, r.mainCount, u, k);
    if (kind === "bonus") {
      const left = r.mainMax - r.mainCount;
      const pb = left > 0 ? (u - k) / left : 0; // bonus is one of the player's remaining numbers
      out.set(`${k}-1`, pk * pb);
      out.set(`${k}-0`, pk * (1 - pb));
    } else {
      for (let j = 0; j <= r.extraCount; j++) {
        out.set(`${k}-${j}`, pk * hyper(r.extraMax, r.extraCount, s, j));
      }
    }
  }
  return out;
}

function isShown(kind: "bonus" | "stars", mainCount: number, k: number, x: number) {
  if (kind === "bonus") return k >= 2 && !(k === mainCount && x === 1);
  return k >= 2 || (k === 1 && x === 2);
}

function label(kind: "bonus" | "stars", mainCount: number, k: number, x: number) {
  const nums = k === 1 ? "1 number" : `${k} numbers`;
  if (kind === "bonus") {
    if (k === mainCount) return nums;
    return x === 1 ? `${nums} + bonus` : nums;
  }
  return `${nums} + ${x} star${x === 1 ? "" : "s"}`;
}

export function checkNumbers(input: CheckInput): CheckResult {
  const { draws, rules, game, mainCount, extraCount, kind } = input;
  const mainSet = new Set(input.main);
  const starSet = new Set(input.stars);

  const actual = new Map<string, number>();
  const last = new Map<string, string>();
  const dates = new Map<string, string[]>();
  const perRule = new Map<string, { rule: Ruleset; draws: number }>();
  let analysed = 0;

  for (const dr of draws) {
    const rule = ruleFor(rules, game, dr.d);
    if (!rule) continue;
    analysed++;
    const e = perRule.get(rule.id);
    if (e) e.draws++;
    else perRule.set(rule.id, { rule, draws: 1 });

    let k = 0;
    for (let i = 0; i < mainCount; i++) if (mainSet.has(dr.n[i])) k++;
    let x = 0;
    if (kind === "bonus") x = mainSet.has(dr.n[mainCount]) ? 1 : 0;
    else for (let i = 0; i < extraCount; i++) if (starSet.has(dr.n[mainCount + i])) x++;

    const key = `${k}-${x}`;
    actual.set(key, (actual.get(key) ?? 0) + 1);
    last.set(key, dr.d); // draws are ascending, so the last write is the newest
    const list = dates.get(key);
    if (list) list.push(dr.d);
    else dates.set(key, [dr.d]);
  }

  // expected counts: sum over rule eras of (draws under that rule x chance under that rule)
  const expected = new Map<string, number>();
  for (const { rule, draws: n } of perRule.values()) {
    for (const [key, p] of outcomeProbabilities(rule, kind, input.main, input.stars)) {
      expected.set(key, (expected.get(key) ?? 0) + n * p);
    }
  }

  const tiers: Tier[] = [];
  const maxX = kind === "bonus" ? 1 : extraCount;
  for (let k = mainCount; k >= 0; k--) {
    for (let x = maxX; x >= 0; x--) {
      if (!isShown(kind, mainCount, k, x)) continue;
      const key = `${k}-${x}`;
      tiers.push({
        k,
        x,
        label: label(kind, mainCount, k, x),
        actual: actual.get(key) ?? 0,
        expected: expected.get(key) ?? 0,
        last: last.get(key) ?? null,
      });
    }
  }

  // best result ever: highest k, then highest x, among outcomes that actually happened
  let best: CheckResult["best"] = null;
  for (let k = mainCount; k >= 0 && !best; k--) {
    for (let x = maxX; x >= 0 && !best; x--) {
      const list = dates.get(`${k}-${x}`);
      if (list && list.length > 0) {
        best = {
          label: label(kind, mainCount, k, x),
          count: list.length,
          dates: list.slice(-5).reverse(), // up to five most recent
        };
      }
    }
  }

  return {
    analysed,
    since: draws[0]?.d ?? "",
    until: draws[draws.length - 1]?.d ?? "",
    tiers,
    best,
  };
}
