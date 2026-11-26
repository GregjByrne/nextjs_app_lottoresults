import { cacheLife, cacheTag } from "next/cache";
import { prisma } from "@/lib/prisma"; // <- adjust to your Prisma client path
import type { StoredDraw } from "./checkNumbers";

// All draws for one category, ascending. Cached; invalidated by the existing `lottorecords` tag.
export async function getGameDraws(lottoCatId: number): Promise<StoredDraw[]> {
  "use cache";
  cacheTag("lottorecords");
  cacheLife("results");

  const rows = await prisma.lottorecords.findMany({
    where: { lottoCatId  }, // <- adjust if your category column has another name
    select: { inputDate: true, num_1: true, num_2: true, num_3: true, num_4: true, num_5: true, num_6: true, num_7: true },
    orderBy: { inputDate: "asc" },
  });

  return rows.map((r) => ({
    d: r.inputDate.toISOString().slice(0, 10),
    n: [r.num_1, r.num_2, r.num_3, r.num_4, r.num_5, r.num_6, r.num_7].map((v) => Number(v ?? 0)),
  }));
}
