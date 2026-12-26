/** A native radio button with a card-sized touch target. */
export function OptionCard({ name, value, label, lang }: { name: string; value: string; label: string; lang?: string }) {
  return (
    <label className="flex min-h-15 cursor-pointer items-center gap-4 rounded-2xl border-2 border-transparent bg-white px-5 py-3.5 text-lg transition-colors hover:border-ink has-checked:border-ink has-checked:bg-gold has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-ink">
      <input
        type="radio"
        name={name}
        value={value}
        required
        className="size-5 shrink-0 appearance-none rounded-full border-2 border-ink outline-none checked:border-6"
      />
      <span lang={lang}>{label}</span>
    </label>
  );
}
