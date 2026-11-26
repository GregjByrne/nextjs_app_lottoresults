import type { GameKey } from "@/constants/previousResults";

export const CHECKER_HREF: Record<GameKey, string> = {
  lotto: "/check-my-numbers",
  euromillions: "/check-my-numbers/euromillions",
  dailymillion: "/check-my-numbers/daily-million",
};

export const CHECKER_NAV = [
  { href: "/check-my-numbers", label: "Irish Lotto" },
  { href: "/check-my-numbers/euromillions", label: "EuroMillions" },
  { href: "/check-my-numbers/daily-million", label: "Daily Million" },
];
