import { services } from "@/content/site";

export type ContactValues = {
  name: string;
  email: string;
  phone: string;
  organization: string;
  service: string;
  message: string;
};

export type ContactErrors = Partial<Record<keyof ContactValues, string>>;

export const emptyContact: ContactValues = {
  name: "",
  email: "",
  phone: "",
  organization: "",
  service: "",
  message: "",
};

export const serviceOptions = [
  ...services.map((service) => ({ value: service.id as string, label: service.title })),
  { value: "outro", label: "Outro ou ainda não sei" },
];

export const MESSAGE_MIN = 20;
export const MESSAGE_MAX = 2000;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const phoneDigits = values.phone.replace(/\D/g, "");
  const message = values.message.trim();

  if (!name) errors.name = "Informe seu nome.";
  else if (name.length < 2) errors.name = "O nome deve ter pelo menos 2 caracteres.";

  if (!email) errors.email = "Informe seu e-mail.";
  else if (!EMAIL_PATTERN.test(email)) errors.email = "Informe um e-mail válido, como nome@exemplo.com.";

  if (values.phone.trim() && (phoneDigits.length < 10 || phoneDigits.length > 13)) {
    errors.phone = "Informe um telefone válido com DDD.";
  }

  if (!serviceOptions.some((option) => option.value === values.service)) {
    errors.service = "Selecione o serviço de interesse.";
  }

  if (!message) errors.message = "Conte um pouco sobre o seu projeto.";
  else if (message.length < MESSAGE_MIN) {
    errors.message = `Escreva pelo menos ${MESSAGE_MIN} caracteres.`;
  } else if (message.length > MESSAGE_MAX) {
    errors.message = `Use no máximo ${MESSAGE_MAX} caracteres.`;
  }

  return errors;
}

export function serviceLabel(value: string) {
  return serviceOptions.find((option) => option.value === value)?.label ?? value;
}

export function formatContactMessage(values: ContactValues) {
  return [
    `Nome: ${values.name.trim()}`,
    `E-mail: ${values.email.trim()}`,
    values.phone.trim() && `Telefone: ${values.phone.trim()}`,
    values.organization.trim() && `Empresa: ${values.organization.trim()}`,
    `Serviço: ${serviceLabel(values.service)}`,
    "",
    values.message.trim(),
  ]
    .filter((line): line is string => typeof line === "string")
    .join("\n");
}
