import { processSteps } from "@/content/site";
import { SectionHeading } from "./section-heading";

export function Process() {
  return (
    <section
      id="processo"
      aria-labelledby="processo-title"
      className="on-dark bg-ink py-20 text-white sm:py-28"
    >
      <div className="container-site">
        <SectionHeading
          id="processo-title"
          eyebrow="Processo"
          title="Um caminho organizado do início ao fim"
          description="Dividimos o desenvolvimento em etapas claras para reduzir incertezas e manter você por dentro de cada decisão."
          dark
        />
        <ol className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-ink-line bg-ink-line sm:grid-cols-2 lg:grid-cols-3">
          {processSteps.map((step, index) => (
            <li key={step.title} className="bg-ink-soft p-7 sm:p-8">
              <span
                className="flex size-11 items-center justify-center rounded-full border border-mint/40 bg-mint/10 font-display font-semibold text-mint"
                aria-hidden="true"
              >
                {index + 1}
              </span>
              <h3 className="mt-5 text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-slate-300">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
