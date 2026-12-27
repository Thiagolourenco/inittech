"use client";

import { useEffect, useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import { company, getContactChannel } from "@/config/company";
import {
  emptyContact,
  formatContactMessage,
  MESSAGE_MAX,
  MESSAGE_MIN,
  serviceLabel,
  serviceOptions,
  validateContact,
  type ContactErrors,
  type ContactValues,
} from "@/lib/contact";
import { InfoIcon } from "./icons";
import { SERVICE_EVENT } from "./service-link";

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "demo" }
  | { kind: "draft"; via: "email" | "whatsapp" }
  | { kind: "sent" }
  | { kind: "error" };

const fieldOrder: (keyof ContactValues)[] = ["name", "email", "phone", "organization", "service", "message"];

const channel = getContactChannel();

const submitLabel = {
  endpoint: "Enviar mensagem",
  email: "Continuar no e-mail",
  whatsapp: "Continuar no WhatsApp",
  demo: "Testar formulário",
}[channel];

export function ContactForm() {
  const [values, setValues] = useState<ContactValues>(emptyContact);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onSelect = (event: Event) => {
      const service = (event as CustomEvent<string>).detail;
      setValues((current) => ({ ...current, service }));
      setErrors((current) => ({ ...current, service: undefined }));
    };
    window.addEventListener(SERVICE_EVENT, onSelect);
    return () => window.removeEventListener(SERVICE_EVENT, onSelect);
  }, []);

  useEffect(() => {
    if (status.kind !== "idle" && status.kind !== "sending") statusRef.current?.focus();
  }, [status]);

  const onChange = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const next = { ...values, [event.target.name]: event.target.value };
    setValues(next);
    if (submitted) setErrors(validateContact(next));
    if (status.kind !== "idle" && status.kind !== "sending") setStatus({ kind: "idle" });
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status.kind === "sending") return;

    const nextErrors = validateContact(values);
    setSubmitted(true);
    setErrors(nextErrors);

    const firstInvalid = fieldOrder.find((field) => nextErrors[field]);
    if (firstInvalid) {
      setStatus({ kind: "idle" });
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    const { formEndpoint, email, whatsapp } = company.contact;

    if (channel === "demo") {
      setStatus({ kind: "demo" });
      return;
    }

    if (channel === "email" && email) {
      const subject = encodeURIComponent(`Contato pelo site: ${serviceLabel(values.service)}`);
      const body = encodeURIComponent(formatContactMessage(values));
      window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
      setStatus({ kind: "draft", via: "email" });
      return;
    }

    if (channel === "whatsapp" && whatsapp) {
      const text = encodeURIComponent(formatContactMessage(values));
      window.open(`https://wa.me/${whatsapp.replace(/\D/g, "")}?text=${text}`, "_blank", "noopener,noreferrer");
      setStatus({ kind: "draft", via: "whatsapp" });
      return;
    }

    if (!formEndpoint) return;
    setStatus({ kind: "sending" });
    try {
      const response = await fetch(formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          phone: values.phone.trim(),
          organization: values.organization.trim(),
          service: serviceLabel(values.service),
          message: values.message.trim(),
        }),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      setValues(emptyContact);
      setErrors({});
      setSubmitted(false);
      setStatus({ kind: "sent" });
    } catch {
      setStatus({ kind: "error" });
    }
  };

  const fieldProps = (name: keyof ContactValues, hint?: string) => ({
    id: `contact-${name}`,
    name,
    value: values[name],
    onChange,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby":
      [errors[name] && `contact-${name}-error`, hint].filter(Boolean).join(" ") || undefined,
    className: `mt-1.5 block w-full rounded-xl border bg-white px-4 py-3 text-base text-ink placeholder:text-slate-500 transition-colors focus:border-brand ${
      errors[name] ? "border-red-600 bg-red-50/40" : "border-slate-300"
    }`,
  });

  const errorCount = Object.values(errors).filter(Boolean).length;

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={onSubmit}
      aria-labelledby="form-title"
      className="rounded-3xl border border-line bg-white p-6 text-ink shadow-xl shadow-ink/5 sm:p-8"
    >
      <h3 id="form-title" className="text-xl font-semibold">
        Conte sobre o seu projeto
      </h3>
      <p className="mt-1 text-sm text-muted">Campos marcados com * são obrigatórios.</p>

      {channel === "demo" && (
        <div className="mt-5 flex gap-3 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950">
          <InfoIcon className="mt-0.5 size-5 shrink-0 text-amber-700" />
          <p>
            <strong className="font-semibold">Formulário de demonstração.</strong> Nenhum canal de
            contato foi configurado ainda, então as informações preenchidas aqui não são enviadas.
          </p>
        </div>
      )}
      {(channel === "email" || channel === "whatsapp") && (
        <p className="mt-5 rounded-xl bg-brand-soft p-4 text-sm">
          Ao continuar, a mensagem será aberta no seu {channel === "email" ? "aplicativo de e-mail" : "WhatsApp"} para
          você concluir o envio.
        </p>
      )}

      {errorCount > 0 && (
        <p role="alert" className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-800">
          {errorCount === 1
            ? "Revise o campo destacado antes de continuar."
            : `Revise os ${errorCount} campos destacados antes de continuar.`}
        </p>
      )}

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <Field name="name" label="Nome" required error={errors.name}>
          <input {...fieldProps("name")} type="text" autoComplete="name" required maxLength={100} />
        </Field>
        <Field name="email" label="E-mail" required error={errors.email}>
          <input
            {...fieldProps("email")}
            type="email"
            autoComplete="email"
            inputMode="email"
            required
            maxLength={150}
            placeholder="nome@exemplo.com"
          />
        </Field>
        <Field name="phone" label="Telefone" error={errors.phone}>
          <input
            {...fieldProps("phone")}
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            maxLength={20}
            placeholder="(00) 00000-0000"
          />
        </Field>
        <Field name="organization" label="Empresa" error={errors.organization}>
          <input {...fieldProps("organization")} type="text" autoComplete="organization" maxLength={100} />
        </Field>
        <Field name="service" label="Serviço de interesse" required error={errors.service} wide>
          <select {...fieldProps("service")} required>
            <option value="">Selecione uma opção</option>
            {serviceOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </Field>
        <Field name="message" label="Mensagem" required error={errors.message} wide>
          <textarea
            {...fieldProps("message", "contact-message-hint")}
            rows={5}
            required
            maxLength={MESSAGE_MAX}
            placeholder="Descreva a ideia, o público e o que você espera do aplicativo."
          />
          <p id="contact-message-hint" className="mt-1.5 flex justify-between gap-4 text-xs text-muted">
            <span>Mínimo de {MESSAGE_MIN} caracteres.</span>
            <span aria-hidden="true">
              {values.message.length}/{MESSAGE_MAX}
            </span>
          </p>
        </Field>
      </div>

      {company.privacyPolicyUrl && (
        <p className="mt-5 text-sm text-muted">
          Ao enviar, você concorda com a{" "}
          <a href={company.privacyPolicyUrl} className="font-medium text-brand underline">
            Política de Privacidade
          </a>
          .
        </p>
      )}

      <button
        type="submit"
        disabled={status.kind === "sending"}
        className="mt-6 w-full rounded-full bg-brand px-6 py-3.5 font-semibold text-white transition-colors hover:bg-brand-dark disabled:cursor-wait disabled:opacity-70 sm:w-auto"
      >
        {status.kind === "sending" ? "Enviando..." : submitLabel}
      </button>

      <div ref={statusRef} tabIndex={-1} role="status" aria-live="polite" className="outline-none">
        {status.kind === "demo" && (
          <div className="mt-5 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950">
            <p className="font-semibold">Dados válidos, mas a mensagem não foi enviada.</p>
            <p className="mt-1">
              Este formulário é apenas uma demonstração. Nenhuma informação saiu do seu navegador.
            </p>
          </div>
        )}
        {status.kind === "draft" && (
          <div className="mt-5 rounded-xl bg-brand-soft p-4 text-sm">
            Abrimos a mensagem no seu {status.via === "email" ? "aplicativo de e-mail" : "WhatsApp"}. Conclua o
            envio por lá.
          </div>
        )}
        {status.kind === "sent" && (
          <div className="mt-5 rounded-xl border border-emerald-300 bg-emerald-50 p-4 text-sm text-emerald-950">
            Mensagem enviada. Obrigado pelo contato!
          </div>
        )}
        {status.kind === "error" && (
          <div className="mt-5 rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-900">
            Não foi possível enviar a mensagem. Tente novamente em instantes.
          </div>
        )}
      </div>
    </form>
  );
}

function Field({
  name,
  label,
  required,
  error,
  wide,
  children,
}: {
  name: keyof ContactValues;
  label: string;
  required?: boolean;
  error?: string;
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={wide ? "sm:col-span-2" : undefined}>
      <label htmlFor={`contact-${name}`} className="text-sm font-medium">
        {label}
        {required ? (
          <span className="text-red-700" aria-hidden="true">
            {" "}
            *
          </span>
        ) : (
          <span className="font-normal text-muted"> (opcional)</span>
        )}
      </label>
      {children}
      {error && (
        <p id={`contact-${name}-error`} className="mt-1.5 text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
