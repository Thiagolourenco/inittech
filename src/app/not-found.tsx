import Link from "next/link";
import { Logo } from "@/components/logo";

export const metadata = { title: "Página não encontrada" };

export default function NotFound() {
  return (
    <main className="on-dark flex min-h-screen flex-col items-center justify-center bg-ink px-6 text-center text-white">
      <Logo />
      <h1 className="mt-10 text-3xl font-semibold">Página não encontrada</h1>
      <p className="mt-3 text-slate-300">O endereço acessado não existe ou foi alterado.</p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-brand px-6 py-3 font-semibold text-white hover:bg-brand-dark"
      >
        Voltar para o início
      </Link>
    </main>
  );
}
