import type { Metadata } from "next";
import { produtos } from "@/content/materiais";
import { Catalogo } from "./catalogo";

export const metadata: Metadata = {
  title: "Materiais para estudar no seu ritmo",
  description: "Cursos e e-books da Prof.ª Dr.ª Denise Santana sobre escrita científica e enfermagem pediátrica.",
};

export default function MateriaisPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-esmeralda-800 text-creme-100">
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(50%_80%_at_90%_10%,rgba(212,170,82,0.22),transparent_70%)]" />
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <p className="text-xs tracking-[0.3em] text-dourado-500 uppercase">Infoprodutos</p>
          <h1 className="mt-3 max-w-2xl font-serif text-4xl leading-tight md:text-5xl">Materiais para estudar no seu ritmo</h1>
          <p className="mt-4 max-w-xl text-salvia-200">
            Conteúdos práticos sobre escrita científica e enfermagem pediátrica, preparados pela Prof.ª Dr.ª Denise Santana.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-14">
        <Catalogo produtos={produtos} />
      </section>
    </>
  );
}
