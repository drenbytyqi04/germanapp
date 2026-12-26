export function Faq({ items }: { items: readonly { q: string; a: string }[] }) {
  return (
    <div className="flex flex-col gap-3">
      {items.map((item) => (
        <details key={item.q} className="group rounded-2xl bg-white">
          <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-4 rounded-2xl px-5 py-4 text-lg font-semibold">
            {item.q}
            <Chevron />
          </summary>
          <p className="max-w-prose px-5 pb-6">{item.a}</p>
        </details>
      ))}
    </div>
  );
}

/** Turns over when the surrounding `group` details element opens. */
export function Chevron() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden className="size-5 shrink-0 transition-transform group-open:rotate-180">
      <path d="M3 7l7 7 7-7" fill="none" stroke="currentColor" strokeWidth="2.5" />
    </svg>
  );
}
