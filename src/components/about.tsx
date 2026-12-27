import { company } from "@/config/company";
import { principles } from "@/content/site";
import { SectionHeading } from "./section-heading";

export function About() {
  return (
    <section id="sobre" aria-labelledby="sobre-title" className="border-y border-line bg-white py-20 sm:py-28">
      <div className="container-site grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading id="sobre-title" eyebrow={`Sobre a ${company.name}`} title={company.about.title} />
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted">
            {company.about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2">
          {principles.map((principle, index) => (
            <li key={principle.title} className="rounded-2xl border border-line bg-paper p-6">
              <span className="font-display text-sm font-semibold text-brand" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 text-lg font-semibold">{principle.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{principle.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
