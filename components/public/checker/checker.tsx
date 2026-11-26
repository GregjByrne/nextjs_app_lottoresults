import { Suspense } from "react";
import { connection } from "next/server";
import { PREVIOUS_GAMES, type GameKey } from "@/constants/previousResults";
import { RULESETS } from "@/constants/rulesets";
import { getGameDraws } from "@/lib/analytics/gameDraws";
import { checkNumbers } from "@/lib/analytics/checkNumbers";

type SP = Record<string, string | string[] | undefined>;

const toList = (v: string | string[] | undefined) =>
  (Array.isArray(v) ? v : v === undefined ? [] : [v]).map((s) => s.trim());

const fmt = (iso: string) =>
  new Date(iso + "T00:00:00Z").toLocaleDateString("en-IE", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

export function Checker({ game, searchParams }: { game: GameKey; searchParams: Promise<SP> }) {
  return (
    <Suspense fallback={<div className="h-64 rounded-lg bg-white/5" aria-hidden />}>
      <CheckerInner game={game} searchParams={searchParams} />
    </Suspense>
  );
}

async function CheckerInner({ game, searchParams }: { game: GameKey; searchParams: Promise<SP> }) {
  await connection();
  const sp = await searchParams;
  const def = PREVIOUS_GAMES[game];
  const current = RULESETS.find((r) => r.game === game && r.endDate === null)!;
  const kind = game === "euromillions" ? "stars" : "bonus";

  const catId = Number(Array.isArray(sp.draw) ? sp.draw[0] : sp.draw) || def.draws[0].catId;
  const draw = def.draws.find((d) => d.catId === catId) ?? def.draws[0];

  const submitted = sp.n !== undefined;
  const nRaw = toList(sp.n);
  const sRaw = toList(sp.s);
  const hasStars = kind === "stars";

  let error: string | null = null;
  let result: Awaited<ReturnType<typeof run>> | null = null;

  async function run(main: number[], stars: number[]) {
    const draws = await getGameDraws(draw.catId);
    return checkNumbers({ draws, rules: RULESETS, game: current.game, mainCount: draw.mainCount, extraCount: draw.extraCount, kind, main, stars });
  }

  if (submitted) {
    const main = nRaw.map(Number);
    const stars = sRaw.map(Number);
    const bad = (a: number[], max: number) => a.some((n) => !Number.isInteger(n) || n < 1 || n > max);
    const dup = (a: number[]) => new Set(a).size !== a.length;
    if (nRaw.length !== draw.mainCount || nRaw.some((s) => s === "")) error = `Please enter all ${draw.mainCount} numbers.`;
    else if (bad(main, current.mainMax)) error = `Numbers must be whole numbers from 1 to ${current.mainMax}.`;
    else if (dup(main)) error = "Each number can only be used once.";
    else if (hasStars && (sRaw.length !== current.extraCount || sRaw.some((s) => s === ""))) error = `Please enter both Lucky Stars.`;
    else if (hasStars && bad(stars, current.extraMax)) error = `Lucky Stars must be from 1 to ${current.extraMax}.`;
    else if (hasStars && dup(stars)) error = "Each Lucky Star can only be used once.";
    else result = await run(main, stars);
  }

  const input = "w-14 rounded border border-slate-300 bg-white px-2 py-2 text-center text-slate-900 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none";
  return (
    <div className="space-y-6">
      <form method="get" className="rounded-lg bg-white p-4 text-slate-900 shadow">
        <label className="block text-sm font-medium" htmlFor="draw">Draw</label>
        <select id="draw" name="draw" defaultValue={draw.catId} className="mt-1 w-full max-w-xs rounded border border-slate-300 bg-white px-2 py-2">
          {def.draws.map((d) => <option key={d.catId} value={d.catId}>{d.label}</option>)}
        </select>

        <fieldset className="mt-4">
          <legend className="text-sm font-medium">Your {draw.mainCount} numbers (1–{current.mainMax})</legend>
          <div className="mt-1 flex flex-wrap gap-2">
            {Array.from({ length: draw.mainCount }, (_, i) => (
              <input key={i} name="n" type="number" inputMode="numeric" min={1} max={current.mainMax} defaultValue={nRaw[i] ?? ""} aria-label={`Number ${i + 1}`} className={input} />
            ))}
          </div>
        </fieldset>

        {hasStars && (
          <fieldset className="mt-4">
            <legend className="text-sm font-medium">Your {current.extraCount} Lucky Stars (1–{current.extraMax})</legend>
            <div className="mt-1 flex gap-2">
              {Array.from({ length: current.extraCount }, (_, i) => (
                <input key={i} name="s" type="number" inputMode="numeric" min={1} max={current.extraMax} defaultValue={sRaw[i] ?? ""} aria-label={`Lucky Star ${i + 1}`} className={input} />
              ))}
            </div>
          </fieldset>
        )}

        {error && <p role="alert" className="mt-3 text-sm font-medium text-red-700">{error}</p>}
        <button type="submit" className="mt-4 rounded bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700">Check my numbers</button>
      </form>

      {result && (
        <section aria-live="polite" className="space-y-4 rounded-lg bg-white p-4 text-slate-900 shadow">
          <h2 className="text-lg font-semibold">Your numbers across {result.analysed.toLocaleString("en-IE")} {draw.label} draws</h2>
          <p className="text-sm text-slate-600">{fmt(result.since)} to {fmt(result.until)}. Each draw is judged under the rules in force on that date.</p>

          <p className="text-sm">
            {result.best ? (
              <>Best result ever: <strong>{result.best.label}</strong>, {result.best.count} time{result.best.count === 1 ? "" : "s"}
              {result.best.count > 1 ? " — most recently " : " — on "}{result.best.dates.map(fmt).join(", ")}.</>
            ) : "Your numbers have never matched at any level shown below."}
          </p>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[28rem] text-left text-sm">
              <thead><tr className="border-b border-slate-200 text-slate-600">
                <th className="py-2 pr-3">Match</th><th className="py-2 pr-3 text-right">Times</th>
                <th className="py-2 pr-3 text-right">Expected by chance</th><th className="py-2">Last time</th>
              </tr></thead>
              <tbody>
                {result.tiers.map((t) => (
                  <tr key={`${t.k}-${t.x}`} className="border-b border-slate-100">
                    <td className="py-2 pr-3">{t.label}</td>
                    <td className="py-2 pr-3 text-right tabular-nums">{t.actual}</td>
                    <td className="py-2 pr-3 text-right tabular-nums">{t.expected < 10 ? t.expected.toFixed(2) : Math.round(t.expected)}</td>
                    <td className="py-2">{t.last ? fmt(t.last) : "Never"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-xs text-slate-600">
            Past results do not influence future draws, and no set of numbers is luckier than another. “Expected by chance” shows how often any
            numbers would be expected to match this way over the same draws.
            {game === "lotto" && " Numbers above 45 could not have been drawn before the pool was widened to 47 in September 2015."}
          </p>
        </section>
      )}
    </div>
  );
}
