import { solutions, type SolutionKind } from "@/content/site";
import { ArrowIcon, InfoIcon } from "./icons";
import { SectionHeading } from "./section-heading";
import { ServiceLink } from "./service-link";

export function Solutions() {
  return (
    <section id="solucoes" aria-labelledby="solucoes-title" className="py-20 sm:py-28">
      <div className="container-site">
        <SectionHeading
          id="solucoes-title"
          eyebrow="Soluções"
          title="Ideias do que podemos construir"
          description="Alguns exemplos conceituais de aplicativos para inspirar o seu próximo projeto."
        />
        <p className="mt-6 inline-flex items-start gap-2 rounded-xl border border-brand/20 bg-brand-soft px-4 py-3 text-sm text-ink">
          <InfoIcon className="mt-0.5 size-4 shrink-0 text-brand" />
          Os exemplos abaixo são conceitos ilustrativos e não representam projetos de clientes.
        </p>

        <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {solutions.map((solution) => (
            <li
              key={solution.kind}
              className="flex flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-sm"
            >
              <div className="relative">
                <SolutionPreview kind={solution.kind} />
                <span className="absolute top-4 left-4 rounded-full bg-ink/85 px-3 py-1 text-xs font-semibold text-white">
                  Conceito ilustrativo
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-sm font-medium text-brand">{solution.category}</p>
                <h3 className="mt-1.5 text-xl font-semibold">{solution.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{solution.description}</p>
                <ul className="mt-4 mb-6 flex flex-wrap gap-2" aria-label="Funcionalidades do conceito">
                  {solution.features.map((feature) => (
                    <li key={feature} className="rounded-full bg-paper px-3 py-1 text-xs font-medium text-muted ring-1 ring-line">
                      {feature}
                    </li>
                  ))}
                </ul>
                <ServiceLink
                  service={solution.service}
                  className="mt-auto inline-flex items-center gap-1.5 self-start text-sm font-semibold text-brand hover:text-brand-dark"
                >
                  <span>
                    Quero algo parecido<span className="sr-only"> com {solution.title}</span>
                  </span>
                  <ArrowIcon className="size-4" />
                </ServiceLink>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function SolutionPreview({ kind }: { kind: SolutionKind }) {
  if (kind === "agenda") {
    return (
      <div aria-hidden="true" className="flex h-60 items-end justify-center overflow-hidden bg-linear-to-br from-brand to-indigo-900 pt-14">
        <div className="h-48 w-40 rounded-t-[1.4rem] border-4 border-b-0 border-ink bg-white p-3">
          <div className="h-2.5 w-16 rounded-full bg-ink/80" />
          <div className="mt-3 grid grid-cols-4 gap-1.5">
            {Array.from({ length: 8 }, (_, i) => (
              <div key={i} className={`h-6 rounded-md ${i === 2 ? "bg-brand" : "bg-brand-soft"}`} />
            ))}
          </div>
          <div className="mt-3 space-y-2">
            <div className="h-7 rounded-lg border border-line" />
            <div className="h-7 rounded-lg bg-ink" />
          </div>
        </div>
      </div>
    );
  }

  if (kind === "pedidos") {
    return (
      <div aria-hidden="true" className="flex h-60 items-end justify-center gap-3 overflow-hidden bg-linear-to-br from-emerald-600 to-teal-900 pt-14">
        <div className="h-48 w-36 rounded-t-[1.4rem] border-4 border-b-0 border-ink bg-white p-3">
          <div className="h-14 rounded-lg bg-amber-100" />
          <div className="mt-2.5 h-2 w-20 rounded-full bg-ink/70" />
          <div className="mt-1.5 h-2 w-12 rounded-full bg-slate-200" />
          <div className="mt-3 grid grid-cols-2 gap-2">
            <div className="h-10 rounded-lg bg-emerald-100" />
            <div className="h-10 rounded-lg bg-rose-100" />
          </div>
        </div>
        <div className="mb-8 w-28 rounded-xl bg-white p-3 shadow-xl">
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex items-center gap-2 py-1.5">
              <span className={`size-3 rounded-full ${i < 2 ? "bg-emerald-500" : "bg-slate-200"}`} />
              <span className="h-1.5 flex-1 rounded-full bg-slate-200" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div aria-hidden="true" className="flex h-60 items-end justify-center overflow-hidden bg-linear-to-br from-slate-700 to-ink px-6 pt-14">
      <div className="h-44 w-full max-w-72 overflow-hidden rounded-t-xl border-4 border-b-0 border-slate-500 bg-white">
        <div className="flex h-full">
          <div className="w-12 space-y-2 bg-ink-soft p-2">
            <div className="h-2 rounded-full bg-glow" />
            <div className="h-2 rounded-full bg-white/20" />
            <div className="h-2 rounded-full bg-white/20" />
          </div>
          <div className="flex-1 space-y-2.5 p-3">
            <div className="flex h-14 items-end gap-1.5 rounded-lg bg-paper p-2">
              {[40, 65, 50, 80, 60, 90].map((h, i) => (
                <div key={i} className="flex-1 rounded-sm bg-brand/80" style={{ height: `${h}%` }} />
              ))}
            </div>
            {[0, 1].map((i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="size-4 rounded bg-mint" />
                <span className="h-2 flex-1 rounded-full bg-slate-200" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
