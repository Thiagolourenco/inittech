"use client";

import { useEffect, useRef, useState } from "react";
import { company } from "@/config/company";
import { navigation } from "@/content/site";
import { CloseIcon, MenuIcon } from "./icons";
import { Logo } from "./logo";

export function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const sections = navigation
      .map((item) => document.getElementById(item.href.slice(1)))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    sections.forEach((section) => observer.observe(section));

    const onScroll = () => {
      if (window.scrollY < 200) setActive(null);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onPointer = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 64rem)");
    const onResize = () => {
      if (desktop.matches) setOpen(false);
    };

    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    desktop.addEventListener("change", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header
      ref={headerRef}
      className="on-dark sticky top-0 z-50 border-b border-white/10 bg-ink text-white"
    >
      <div className="container-site flex h-18 items-center justify-between gap-6">
        <a href="#inicio" onClick={close} aria-label={`${company.name}, voltar ao início`}>
          <Logo />
        </a>

        <nav aria-label="Navegação principal" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navigation.slice(0, -1).map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={active === item.href ? "location" : undefined}
                  className={`rounded-full px-3.5 py-2 text-sm font-medium transition-colors hover:bg-white/10 hover:text-white ${
                    active === item.href ? "bg-white/10 text-white" : "text-slate-300"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href="#contato"
          className="hidden rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-mint lg:inline-flex"
        >
          Fale com a gente
        </a>

        <button
          ref={toggleRef}
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-xl border border-white/15 text-white hover:bg-white/10 lg:hidden"
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <CloseIcon className="size-6" /> : <MenuIcon className="size-6" />}
        </button>
      </div>

      <nav
        id="menu-mobile"
        aria-label="Navegação mobile"
        hidden={!open}
        className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-white/10 bg-ink lg:hidden"
      >
        <ul className="container-site flex flex-col gap-1 py-4">
          {navigation.slice(0, -1).map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={close}
                aria-current={active === item.href ? "location" : undefined}
                className="block rounded-xl px-3 py-3 text-base font-medium text-slate-100 hover:bg-white/10"
              >
                {item.label}
              </a>
            </li>
          ))}
          <li className="pt-2">
            <a
              href="#contato"
              onClick={close}
              className="block rounded-xl bg-white px-4 py-3 text-center font-semibold text-ink"
            >
              Fale com a gente
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
