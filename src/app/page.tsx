import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Faq } from "@/components/faq";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Process } from "@/components/process";
import { Services } from "@/components/services";
import { Solutions } from "@/components/solutions";
import { company, getSiteUrl, getSocialLinks } from "@/config/company";
import { faqs } from "@/content/site";

function structuredData() {
  const siteUrl = getSiteUrl();
  const social = getSocialLinks().map((link) => link.url);
  const { email, phone, address } = company.contact;

  return [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: company.name,
      description: company.description,
      ...(company.legalName ? { legalName: company.legalName } : {}),
      ...(siteUrl ? { url: siteUrl } : {}),
      ...(email ? { email } : {}),
      ...(phone ? { telephone: phone } : {}),
      ...(address ? { address } : {}),
      ...(social.length ? { sameAs: social } : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
  ];
}

export default function Home() {
  return (
    <>
      <a
        href="#conteudo"
        className="sr-only z-[60] rounded-lg bg-white px-4 py-3 font-semibold text-ink shadow-lg focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo" tabIndex={-1} className="outline-none">
        <Hero />
        <Services />
        <About />
        <Process />
        <Solutions />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData()).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
