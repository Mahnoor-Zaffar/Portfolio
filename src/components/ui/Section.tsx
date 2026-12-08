import { forwardRef, type ReactNode } from "react";

type SectionProps = {
  id: string;
  children: ReactNode;
  className?: string;
  ariaLabel?: string;
};

export const Section = forwardRef<HTMLElement, SectionProps>(function Section(
  { id, children, className = "", ariaLabel },
  ref,
) {
  return (
    <section ref={ref} id={id} aria-label={ariaLabel} className={`scroll-mt-20 py-section ${className}`}>
      <div className="shell">{children}</div>
    </section>
  );
});

type SectionHeadingProps = {
  index: string;
  eyebrow?: string;
  title: string;
  description?: string;
};

export function SectionHeading({ index, eyebrow = "System module", title, description }: SectionHeadingProps) {
  return (
    <div className="grid gap-5 md:grid-cols-[5rem_1fr] md:items-start">
      <span className="font-display text-fluid-xl font-bold text-accent/60">{index}</span>
      <div className="max-w-reading">
        <span className="eyebrow">{eyebrow}</span>
        <h2 className="mt-3 text-fluid-2xl font-bold uppercase leading-none tracking-tight">{title}</h2>
        {description && <p className="mt-5 text-fluid-lg leading-relaxed text-body">{description}</p>}
      </div>
    </div>
  );
}
