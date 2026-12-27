"use client";

import { useState } from "react";
import { faqs } from "@/content/site";
import { PlusIcon } from "./icons";
import { SectionHeading } from "./section-heading";

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" aria-labelledby="faq-title" className="border-t border-line bg-white py-20 sm:py-28">
      <div className="container-site grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <div>
          <SectionHeading
            id="faq-title"
            eyebrow="Dúvidas frequentes"
            title="Perguntas sobre o desenvolvimento"
            description="Respostas para as dúvidas mais comuns de quem está planejando um aplicativo."
          />
          <a href="#contato" className="mt-6 inline-block font-semibold text-brand underline-offset-4 hover:underline">
            Tem outra pergunta? Fale com a gente
          </a>
        </div>

        <div className="divide-y divide-line border-y border-line">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={faq.question}>
                <h3 className="font-sans">
                  <button
                    type="button"
                    id={`faq-button-${index}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${index}`}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left text-base font-semibold text-ink hover:text-brand sm:text-lg"
                  >
                    {faq.question}
                    <span
                      className={`flex size-8 shrink-0 items-center justify-center rounded-full transition ${
                        isOpen ? "rotate-45 bg-brand text-white" : "bg-brand-soft text-brand"
                      }`}
                    >
                      <PlusIcon className="size-4" />
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-panel-${index}`}
                  role="region"
                  aria-labelledby={`faq-button-${index}`}
                  hidden={!isOpen}
                  className="pr-12 pb-6 leading-relaxed text-muted"
                >
                  {faq.answer}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
