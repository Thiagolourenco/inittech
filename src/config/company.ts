/**
 * Dados da empresa.
 *
 * Edite este arquivo para atualizar as informações exibidas no site.
 * Campos com `null` ficam ocultos até serem preenchidos.
 */

export type SocialLink = {
  label: string;
  url: string | null;
};

export type CompanyConfig = {
  name: string;
  tagline: string;
  description: string;
  /** Endereço público do site, com https:// e sem barra no final. */
  siteUrl: string | null;
  legalName: string | null;
  /** CNPJ formatado, por exemplo 00.000.000/0000-00. */
  cnpj: string | null;
  privacyPolicyUrl: string | null;
  about: {
    title: string;
    paragraphs: string[];
  };
  contact: {
    email: string | null;
    /** Telefone como deve aparecer no site. */
    phone: string | null;
    /** Número de WhatsApp com código do país e DDD, como deve aparecer no site. */
    whatsapp: string | null;
    address: string | null;
    businessHours: string | null;
    /**
     * URL que recebe o formulário via POST em JSON
     * (por exemplo, um serviço de formulários ou uma API própria).
     */
    formEndpoint: string | null;
  };
  social: SocialLink[];
};

export const company: CompanyConfig = {
  name: "Inittech",
  tagline: "Desenvolvimento de aplicativos mobile e web",
  description:
    "A Inittech desenvolve aplicativos mobile e web, do design de interface à manutenção contínua, com foco em soluções claras e bem construídas.",
  siteUrl: null,
  legalName: null,
  cnpj: null,
  privacyPolicyUrl: null,
  about: {
    title: "Tecnologia pensada para quem vai usar",
    paragraphs: [
      "A Inittech é uma empresa de desenvolvimento de aplicativos. Trabalhamos na criação de produtos digitais para celular e para a web, unindo estratégia, design e engenharia de software.",
      "Acreditamos que um bom aplicativo começa com uma boa compreensão do problema. Por isso, cada projeto parte dos objetivos do negócio e das necessidades das pessoas que vão utilizá-lo no dia a dia.",
    ],
  },
  contact: {
    email: null,
    phone: null,
    whatsapp: null,
    address: null,
    businessHours: null,
    formEndpoint: null,
  },
  social: [
    { label: "LinkedIn", url: null },
    { label: "Instagram", url: null },
    { label: "GitHub", url: null },
  ],
};

export type ContactChannel = "endpoint" | "email" | "whatsapp" | "demo";

export function getContactChannel(config: CompanyConfig = company): ContactChannel {
  const { formEndpoint, email, whatsapp } = config.contact;
  if (formEndpoint) return "endpoint";
  if (email) return "email";
  if (whatsapp) return "whatsapp";
  return "demo";
}

export function getSocialLinks(config: CompanyConfig = company) {
  return config.social.filter(
    (link): link is { label: string; url: string } => Boolean(link.url),
  );
}

export function getSiteUrl(config: CompanyConfig = company): string | null {
  const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const url =
    config.siteUrl || process.env.NEXT_PUBLIC_SITE_URL || (vercelHost ? `https://${vercelHost}` : null);
  return url ? url.replace(/\/+$/, "") : null;
}
