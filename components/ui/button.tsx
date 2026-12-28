import Link from "next/link";
import type { ComponentProps } from "react";

type Variant = "primary" | "secondary" | "dark" | "light";

const base =
  "inline-flex min-h-11 items-center justify-center rounded-full px-6 py-3 text-center font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-60";

// Text on gold is always ink, so the text colour is not configurable.
const variants: Record<Variant, string> = {
  primary: "bg-gold text-ink hover:bg-sand",
  secondary: "border-2 border-ink text-ink hover:bg-sand",
  /** The main button on a gold area. */
  dark: "bg-ink text-cream hover:bg-red",
  /** The second button on an ink or red area. */
  light: "border-2 border-cream text-cream hover:bg-cream hover:text-ink",
};

function buttonClass(variant: Variant, className = "") {
  return `${base} ${variants[variant]} ${className}`.trim();
}

export function Button({
  variant = "primary",
  type = "button",
  className,
  ...props
}: ComponentProps<"button"> & { variant?: Variant }) {
  return <button type={type} className={buttonClass(variant, className)} {...props} />;
}

export function ButtonLink({
  variant = "primary",
  className,
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant }) {
  return <Link className={buttonClass(variant, className)} {...props} />;
}

/** Links that switch a list. Set aria-current on the open one. */
export const pillClass =
  "inline-flex min-h-11 items-center rounded-full border-2 border-ink px-4 font-semibold hover:bg-sand aria-[current=page]:bg-ink aria-[current=page]:text-cream";
