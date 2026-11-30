import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, PlayCircle, Sparkles } from "lucide-react";
import { YouTubePlayer } from "@/components/materiais/youtube-player";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { produtos, videos } from "@/content/materiais";
import { Catalogo } from "./catalogo";

export const metadata: Metadata = {
  title: "Materiais para estudar no seu ritmo",
  description: "Cursos e e-books da Prof.ª Dr.ª Denise Santana sobre escrita científica e enfermagem pediátrica.",
};

export default function MateriaisPage() {
  const destaque = videos[0];

  return (
    <>
      {/* HERO */}
      <section className="dark relative isolate overflow-hidden bg-esmeralda-950 text-foreground">
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[radial-gradient(45%_60%_at_85%_20%,rgba(212,170,82,0.22),transparent_70%),radial-gradient(50%_70%_at_10%_90%,rgba(40,100,81,0.6),transparent_70%)]"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 opacity-[0.06] [background-image:linear-gradient(#f4ead8_1px,transparent_1px),linear-gradient(90deg,#f4ead8_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
        />
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:py-24 lg:grid-cols-[1fr_1.05fr]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-dourado-500/40 bg-dourado-500/10 px-4 py-1.5 text-xs tracking-[0.2em] text-dourado-400 uppercase">
              <Sparkles className="size-3.5" aria-hidden /> Infoprodutos
            </span>
            <h1 className="mt-6 font-serif text-5xl leading-[1.02] md:text-6xl">
              Materiais para estudar
              <span className="mt-1 block font-script text-6xl text-dourado-400 md:text-7xl">no seu ritmo</span>
            </h1>
            <p className="mt-6 max-w-md text-lg text-salvia-200">
              Escrita científica e enfermagem pediátrica, com a didática de quem forma estudantes e profissionais da saúde há
              mais de 13 anos.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 text-sm">
              <a href="#catalogo" className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 hover:border-dourado-500">
                <PlayCircle className="size-4 text-dourado-500" aria-hidden /> Curso em vídeo
              </a>
              <a href="#catalogo" className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 hover:border-dourado-500">
                <BookOpen className="size-4 text-dourado-500" aria-hidden /> E-book
              </a>
            </div>
          </div>

          {destaque && (
            <div className="relative">
              <div aria-hidden className="absolute -inset-3 -z-10 rounded-[2rem] bg-gradient-to-br from-dourado-500/40 via-transparent to-esmeralda-600/40 blur-xl" />
              <div className="rounded-[1.75rem] border border-border bg-esmeralda-900/70 p-3 backdrop-blur">
                <YouTubePlayer id={destaque.id} titulo={destaque.titulo} />
                <div className="flex items-center justify-between gap-3 px-3 pt-4 pb-2">
                  <div>
                    <p className="text-xs tracking-[0.2em] text-dourado-500 uppercase">Assista grátis</p>
                    <p className="font-serif text-lg">Apresentação do curso</p>
                  </div>
                  <a href="#como-elaborar-artigo-cientifico" className="text-sm text-salvia-200 underline-offset-4 hover:text-dourado-400 hover:underline">
                    Ver o curso
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* CATÁLOGO */}
      <section id="catalogo" className="mx-auto max-w-6xl scroll-mt-16 px-6 pt-6 pb-20">
        <Catalogo produtos={produtos} />
      </section>

      {/* VÍDEOS */}
      <section className="bg-creme-200">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs tracking-[0.3em] text-dourado-700 uppercase">No YouTube</p>
              <h2 className="mt-2 font-serif text-3xl text-primary md:text-4xl">Conteúdos em vídeo</h2>
            </div>
            <a
              href={siteConfig.social.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ size: "cta", variant: "outline", className: "self-start md:self-auto" })}
            >
              Ver canal completo <ArrowRight aria-hidden />
            </a>
          </div>
          <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {videos.map((v) => (
              <li key={v.id}>
                <YouTubePlayer id={v.id} titulo={v.titulo} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* PONTE */}
      <section className="px-6 py-20">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 rounded-[2rem] bg-esmeralda-900 p-10 text-center text-creme-100 md:flex-row md:text-left">
          <div className="flex-1">
            <p className="text-xs tracking-[0.3em] text-dourado-500 uppercase">Prefere acompanhamento?</p>
            <p className="mt-2 font-serif text-2xl md:text-3xl">Jornada Acadêmica rumo ao Mestrado 2027</p>
          </div>
          <Link href="/jornada-academica" className={buttonVariants({ size: "cta", className: "bg-dourado-500! text-esmeralda-950!" })}>
            Conhecer a Masterclass <ArrowRight aria-hidden />
          </Link>
        </div>
      </section>
    </>
  );
}
