interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
}

export function SectionHeading({ eyebrow, title, subtitle }: SectionHeadingProps) {
  return (
    <div className="max-w-2xl">
      {eyebrow && (
        <p className="mb-2 font-body text-sm font-semibold uppercase tracking-wide text-spice">
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-3xl font-semibold text-charcoal">{title}</h2>
      {subtitle && <p className="mt-3 font-body text-base text-charcoal">{subtitle}</p>}
    </div>
  );
}
