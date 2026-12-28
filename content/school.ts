import type { Level } from "@/lib/test/adaptive";

/**
 * Facts only the owner can give. Null means missing: the site shows a TODO in development
 * and previews, and hides the block on the live site. Never fill these in by guessing.
 */
type School = {
  contact: { whatsapp: string; email: string; address: string } | null;
  social: { instagram: string; tiktok: string } | null;
  teacher: { name: string; biography: string } | null;
  /** Course length, lessons per week, group size and start date, as shown to visitors. */
  courses: Record<Level, { schedule: string } | null>;
  prices: { course: string; price: string; instalments: string }[] | null;
};

/** Set to true only after a lawyer has reviewed the privacy page. Opens registration on the live site. */
export const PRIVACY_APPROVED: boolean = false;

export const school: School = {
  contact: null,
  social: null,
  teacher: null,
  courses: { A1: null, A2: null, B1: null, B2: null },
  prices: null,
};
