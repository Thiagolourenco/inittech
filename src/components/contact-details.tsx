import type { ReactNode } from "react";
import { company } from "@/config/company";
import { ClockIcon, MailIcon, PhoneIcon, PinIcon } from "./icons";

export type ContactDetail = {
  label: string;
  value: string;
  href?: string;
  icon: ReactNode;
};

export function getContactDetails(): ContactDetail[] {
  const { email, phone, whatsapp, address, businessHours } = company.contact;
  const iconClass = "size-5";
  const details: ContactDetail[] = [];

  if (email) {
    details.push({ label: "E-mail", value: email, href: `mailto:${email}`, icon: <MailIcon className={iconClass} /> });
  }
  if (phone) {
    details.push({
      label: "Telefone",
      value: phone,
      href: `tel:${phone.replace(/[^\d+]/g, "")}`,
      icon: <PhoneIcon className={iconClass} />,
    });
  }
  if (whatsapp) {
    const digits = whatsapp.replace(/\D/g, "");
    details.push({
      label: "WhatsApp",
      value: whatsapp,
      href: `https://wa.me/${digits}`,
      icon: <PhoneIcon className={iconClass} />,
    });
  }
  if (address) {
    details.push({ label: "Endereço", value: address, icon: <PinIcon className={iconClass} /> });
  }
  if (businessHours) {
    details.push({ label: "Horário de atendimento", value: businessHours, icon: <ClockIcon className={iconClass} /> });
  }
  return details;
}
