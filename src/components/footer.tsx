import { company, getSocialLinks } from "@/config/company";
import { navigation, services } from "@/content/site";
import { getContactDetails } from "./contact-details";
import { Logo } from "./logo";
import { ServiceLink } from "./service-link";

export function Footer() {
  const details = getContactDetails();
  const social = getSocialLinks();

  return (
    <footer className="on-dark bg-ink text-slate-300">
      <div className="container-site grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div>
          <a href="#inicio" className="inline-block text-white" aria-label={`${company.name}, voltar ao início`}>
            <Logo />
          </a>
          <p className="mt-4 max-w-xs leading-relaxed">{company.description}</p>
          {social.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-4 text-sm" aria-label="Redes sociais">
              {social.map((link) => (
                <li key={link.label}>
                  <a href={link.url} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                    {link.label}
                    <span className="sr-only"> (abre em nova aba)</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <nav aria-label="Navegação do rodapé">
          <h2 className="text-sm font-semibold text-white">Navegação</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {navigation.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="hover:text-white">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-semibold text-white">Serviços</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {services.map((service) => (
              <li key={service.id}>
                <ServiceLink service={service.id} className="hover:text-white">
                  {service.title}
                </ServiceLink>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-white">Contato</h2>
          {details.length > 0 ? (
            <ul className="mt-4 space-y-2.5 text-sm">
              {details.map((detail) => (
                <li key={detail.label}>
                  {detail.href ? (
                    <a href={detail.href} className="hover:text-white">
                      {detail.value}
                    </a>
                  ) : (
                    detail.value
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-sm leading-relaxed">
              Os canais de contato serão divulgados em breve.
            </p>
          )}
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-3 py-6 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {company.legalName ?? company.name}
            {company.cnpj && ` · CNPJ ${company.cnpj}`}. Todos os direitos reservados.
          </p>
          <div className="flex gap-5">
            {company.privacyPolicyUrl && (
              <a href={company.privacyPolicyUrl} className="hover:text-white">
                Política de Privacidade
              </a>
            )}
            <a href="#inicio" className="hover:text-white">
              Voltar ao topo
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
