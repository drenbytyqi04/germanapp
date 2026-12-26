/** A native radio button with a card-sized touch target. */
export function OptionCard({ name, value, label, lang }: { name: string; value: string; label: string; lang?: string }) {
  return (
    <label className="flex min-h-13 cursor-pointer items-center gap-3 rounded-lg border-2 border-ink/25 bg-white px-4 py-3 has-checked:border-ink has-checked:bg-sand has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-ink">
      <input type="radio" name={name} value={value} required className="size-5 shrink-0 accent-ink outline-none" />
      <span lang={lang}>{label}</span>
    </label>
  );
}
