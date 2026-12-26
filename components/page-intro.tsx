export function PageIntro({ title, lead }: { title: string; lead?: string }) {
  return (
    <div className="flex flex-col gap-4 pt-8 sm:pt-12">
      <h1 className="text-4xl leading-tight sm:text-5xl">{title}</h1>
      {lead && <p className="max-w-prose text-lg text-muted">{lead}</p>}
    </div>
  );
}
