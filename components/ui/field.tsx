/** Shared look of text fields and selects. */
export const fieldClass =
  "min-h-13 w-full rounded-2xl border-2 border-ink bg-white px-4 py-3 text-lg text-ink aria-invalid:border-red";

export function Field({
  id,
  label,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="font-semibold">
        {label}
      </label>
      {children}
      {(error || hint) && (
        <p id={`${id}-hint`} className={error ? "font-semibold text-red" : "text-sm text-muted"}>
          {error ?? hint}
        </p>
      )}
    </div>
  );
}

export function Select({
  options,
  placeholder,
  ...props
}: React.ComponentProps<"select"> & { options: Record<string, string>; placeholder?: string }) {
  return (
    <select {...props} className={fieldClass}>
      {placeholder && <option value="">{placeholder}</option>}
      {Object.entries(options).map(([value, label]) => (
        <option key={value} value={value}>
          {label}
        </option>
      ))}
    </select>
  );
}
