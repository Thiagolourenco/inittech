import { getContactDetails } from "./contact-details";
import { ContactForm } from "./contact-form";
import { CheckIcon } from "./icons";
import { SectionHeading } from "./section-heading";

const tips = [
  "O objetivo do aplicativo e quem vai usá-lo",
  "As plataformas desejadas, como Android, iOS ou web",
  "Se já existe algum sistema ou material de referência",
];

export function Contact() {
  const details = getContactDetails();

  return (
    <section id="contato" aria-labelledby="contato-title" className="border-t border-line py-20 sm:py-28">
      <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div>
          <SectionHeading
            id="contato-title"
            eyebrow="Contato"
            title="Vamos conversar sobre o seu projeto"
            description="Compartilhe o que você tem em mente. Não é preciso ter tudo definido para dar o primeiro passo."
          />

          {details.length > 0 && (
            <dl className="mt-8 space-y-4">
              {details.map((detail) => (
                <div key={detail.label} className="relative min-h-10 pl-13">
                  <dt className="text-sm text-muted">
                    <span className="absolute top-0 left-0 flex size-10 items-center justify-center rounded-xl bg-brand-soft text-brand">
                      {detail.icon}
                    </span>
                    {detail.label}
                  </dt>
                  <dd className="font-medium">
                    {detail.href ? (
                      <a href={detail.href} className="hover:text-brand hover:underline">
                        {detail.value}
                      </a>
                    ) : (
                      detail.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          )}

          <div className="mt-8 rounded-2xl border border-line bg-white p-6">
            <h3 className="font-semibold">O que ajuda a incluir na mensagem</h3>
            <ul className="mt-4 space-y-3 text-muted">
              {tips.map((tip) => (
                <li key={tip} className="flex items-start gap-2.5">
                  <CheckIcon className="mt-0.5 size-5 shrink-0 text-brand" />
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <ContactForm />
      </div>
    </section>
  );
}
