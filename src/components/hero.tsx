import { company } from "@/config/company";
import { ArrowIcon, CheckIcon } from "./icons";

const highlights = ["Android e iOS", "Aplicações web", "UI/UX Design", "Manutenção"];

export function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="on-dark relative overflow-hidden bg-ink text-white"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_70%_30%,black,transparent_70%)]" />
        <div className="absolute -top-40 right-[-10%] size-[38rem] rounded-full bg-brand/35 blur-3xl" />
        <div className="absolute bottom-[-12rem] left-[-8rem] size-[26rem] rounded-full bg-mint/10 blur-3xl" />
      </div>

      <div className="container-site relative grid items-center gap-14 py-16 sm:py-20 lg:grid-cols-[1.05fr_1fr] lg:py-28">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-sm text-slate-200">
            <span className="size-2 rounded-full bg-mint" aria-hidden="true" />
            {company.tagline}
          </p>
          <h1
            id="hero-title"
            className="mt-6 text-4xl leading-[1.08] font-semibold tracking-tight sm:text-5xl xl:text-6xl"
          >
            Transformamos ideias em{" "}
            <span className="bg-linear-to-r from-glow to-mint bg-clip-text text-transparent">
              aplicativos
            </span>{" "}
            bem construídos.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
            A {company.name} cria aplicativos mobile e web sob medida, cuidando de cada etapa: do
            primeiro esboço da interface ao lançamento e à evolução contínua do produto.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#contato"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-3.5 font-semibold text-white shadow-lg shadow-brand/30 transition-colors hover:bg-brand-dark"
            >
              Comece seu projeto
              <ArrowIcon className="size-5 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#servicos"
              className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3.5 font-semibold text-white transition-colors hover:bg-white/10"
            >
              Conheça os serviços
            </a>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-300">
            {highlights.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <CheckIcon className="size-4 text-mint" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}

function HeroVisual() {
  return (
    <div aria-hidden="true" className="relative mx-auto w-full max-w-xl pb-16 sm:pb-20">
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-ink-soft shadow-2xl mr-8 shadow-black/50 sm:mr-10">
        <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
          <span className="size-2.5 rounded-full bg-white/20" />
          <span className="size-2.5 rounded-full bg-white/20" />
          <span className="size-2.5 rounded-full bg-white/20" />
          <span className="ml-3 h-4 flex-1 rounded-full bg-white/5" />
        </div>
        <div className="grid grid-cols-[4.5rem_1fr] sm:grid-cols-[6.5rem_1fr]">
          <div className="space-y-3 border-r border-white/10 p-3 sm:p-4">
            <div className="h-2.5 rounded-full bg-glow/70" />
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="h-2 rounded-full bg-white/10" />
            ))}
          </div>
          <div className="space-y-4 p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <div className="h-3 w-28 rounded-full bg-white/25" />
              <div className="h-6 w-16 rounded-full bg-brand" />
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              {["bg-glow/60", "bg-mint/60", "bg-white/30"].map((color) => (
                <div key={color} className="rounded-xl bg-white/5 p-3">
                  <div className={`size-5 rounded-md ${color}`} />
                  <div className="mt-3 h-2 w-3/4 rounded-full bg-white/15" />
                </div>
              ))}
            </div>
            <div className="rounded-xl bg-white/5 p-4">
              <svg viewBox="0 0 300 90" className="h-20 w-full sm:h-24" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="hero-area" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#9db2ff" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#9db2ff" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d="M0 70 C40 60 60 30 100 42 S160 70 200 36 S260 14 300 20 V90 H0Z" fill="url(#hero-area)" />
                <path d="M0 70 C40 60 60 30 100 42 S160 70 200 36 S260 14 300 20" fill="none" stroke="#9db2ff" strokeWidth="2.5" />
              </svg>
            </div>
            <div className="space-y-2">
              <div className="h-2 w-2/3 rounded-full bg-white/10" />
              <div className="h-2 w-1/2 rounded-full bg-white/10" />
            </div>
          </div>
        </div>
      </div>

      <div className="absolute right-0 bottom-0 w-32 rounded-[1.6rem] border-4 border-slate-700 bg-white p-2.5 shadow-2xl shadow-black/60 sm:w-40 sm:p-3">
        <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-slate-200" />
        <div className="rounded-xl bg-brand p-3">
          <div className="h-2 w-12 rounded-full bg-white/60" />
          <div className="mt-2 h-2.5 w-16 rounded-full bg-white" />
          <div className="mt-3 h-5 w-full rounded-md bg-white/20" />
        </div>
        <div className="mt-3 space-y-2.5">
          {["bg-brand-soft", "bg-emerald-100", "bg-amber-100"].map((color) => (
            <div key={color} className="flex items-center gap-2">
              <div className={`size-6 shrink-0 rounded-lg ${color}`} />
              <div className="flex-1 space-y-1">
                <div className="h-1.5 w-full rounded-full bg-slate-300" />
                <div className="h-1.5 w-2/3 rounded-full bg-slate-200" />
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 h-6 rounded-lg bg-ink" />
      </div>

      <div className="absolute bottom-4 -left-6 hidden items-center gap-2.5 rounded-xl border border-white/10 bg-ink-soft/95 px-3.5 py-2.5 shadow-xl backdrop-blur sm:flex">
        <span className="flex size-7 items-center justify-center rounded-lg bg-mint/15 text-mint">
          <CheckIcon className="size-4" />
        </span>
        <span className="text-xs font-medium text-slate-200 sm:text-sm">Do design ao lançamento</span>
      </div>
    </div>
  );
}
