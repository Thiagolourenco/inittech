import { services, type ServiceId } from "@/content/site";
import { ArrowIcon, CheckIcon, DesignIcon, MaintenanceIcon, MobileIcon, WebIcon } from "./icons";
import { SectionHeading } from "./section-heading";
import { ServiceLink } from "./service-link";

const icons: Record<ServiceId, typeof MobileIcon> = {
  mobile: MobileIcon,
  web: WebIcon,
  design: DesignIcon,
  manutencao: MaintenanceIcon,
};

export function Services() {
  return (
    <section id="servicos" aria-labelledby="servicos-title" className="py-20 sm:py-28">
      <div className="container-site">
        <SectionHeading
          id="servicos-title"
          eyebrow="Serviços"
          title="Tudo o que o seu aplicativo precisa"
          description="Atuamos em todas as fases de um produto digital, da concepção da experiência à sustentação depois do lançamento."
        />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => {
            const ServiceIcon = icons[service.id];
            return (
              <li
                key={service.id}
                className="group flex flex-col rounded-2xl border border-line bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-brand/40 hover:shadow-lg"
              >
                <span className="flex size-12 items-center justify-center rounded-xl bg-brand-soft text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                  <ServiceIcon className="size-6" />
                </span>
                <h3 className="mt-5 text-lg font-semibold">{service.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{service.description}</p>
                <ul className="mt-5 mb-6 space-y-2 text-sm">
                  {service.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckIcon className="mt-0.5 size-4 shrink-0 text-brand" />
                      {item}
                    </li>
                  ))}
                </ul>
                <ServiceLink
                  service={service.id}
                  className="mt-auto inline-flex items-center gap-1.5 self-start text-sm font-semibold text-brand hover:text-brand-dark"
                >
                  <span>
                    Conversar sobre isso<span className="sr-only">: {service.title}</span>
                  </span>
                  <ArrowIcon className="size-4" />
                </ServiceLink>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
