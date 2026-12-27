export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  dark = false,
}: {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
  dark?: boolean;
}) {
  return (
    <div className="max-w-2xl">
      <p
        className={`text-sm font-semibold tracking-widest uppercase ${dark ? "text-mint" : "text-brand"}`}
      >
        {eyebrow}
      </p>
      <h2 id={id} className="mt-3 text-3xl leading-tight font-semibold tracking-tight sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className={`mt-4 text-lg leading-relaxed ${dark ? "text-slate-300" : "text-muted"}`}>
          {description}
        </p>
      )}
    </div>
  );
}
