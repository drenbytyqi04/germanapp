/** The gold area at the top of every page. It continues the header. */
export function PageIntro({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="bg-gold">
      <div className="page flex flex-col items-start gap-5 pt-8 pb-12 sm:pt-14 sm:pb-16">
        <h1 className="display max-w-4xl text-5xl sm:text-7xl">{title}</h1>
        {children && <div className="flex max-w-prose flex-col items-start gap-5 text-lg">{children}</div>}
      </div>
    </div>
  );
}
