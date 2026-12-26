import { BANK_APPROVED } from "@/content/bank";

/** True only on the live site. Missing school facts are shown as TODO everywhere else. */
export const isLive = process.env.VERCEL_ENV === "production";

/** Unreviewed questions never reach the live site. */
export const testIsOpen = BANK_APPROVED || !isLive;

/** The oral exam still answers with samples, so it never opens on the live site. */
export const examIsOpen = !isLive;
