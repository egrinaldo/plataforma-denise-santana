import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Radio } from "lucide-react";
import { icones } from "@/components/icons";
import { buttonVariants } from "@/components/ui/button";
import { lives } from "@/content/lives";

export const metadata: Metadata = {
  title: "Ciclo de lives: Jornada rumo ao Mestrado 2027",
  description: lives.descricao,
};

export default function LivesPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative isolate overflow-hidden">
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[radial-gradient(50%_60%_at_20%_20%,rgba(40,100,81,0.5),transparent_70%),radial-gradient(40%_50%_at_90%_80%,rgba(212,170,82,0.12),transparent_70%)]"
        />
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-[1.2fr_0.8fr] md:py-24">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-dourado-500 px-4 py-1.5 text-xs font-bold tracking-[0.25em] text-esmeralda-950 uppercase">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-red-600 opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-red-600" />
              </span>
              {lives.selo}
            </span>
            <h1 className="mt-8 font-serif text-5xl leading-[1.05] md:text-7xl">
              {lives.titulo}
              <span className="block text-dourado-500">{lives.destaque}</span>
            </h1>
            <p className="mt-4 text-lg text-salvia-300">{lives.subtitulo}</p>

            <div className="mt-10">
              <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase">Horário</p>
              <p className="mt-1 font-serif text-5xl text-dourado-500 md:text-6xl">
                {lives.horario.inicio} <span className="text-3xl text-foreground/70">às</span> {lives.horario.fim}
              </p>
            </div>
            <p className="mt-8 max-w-lg leading-relaxed text-muted-foreground">{lives.descricao}</p>
          </div>

          <div className="relative mx-auto w-full max-w-xs">
            <div className="overflow-hidden rounded-t-full border-2 border-dourado-500 p-2">
              <Image
                src="/images/mentora/denise-jaleco-circular.webp"
                alt="Prof.ª Dr.ª Denise Santana"
                width={320}
                height={320}
                priority
                className="aspect-[4/5] w-full rounded-t-full object-cover"
              />
            </div>
            <div className="absolute -bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-border bg-esmeralda-900 px-4 py-2 whitespace-nowrap shadow-xl">
              <Radio className="size-4 text-dourado-500" aria-hidden />
              <span className="text-sm">com Prof.ª Dr.ª Denise Santana</span>
            </div>
          </div>
        </div>
      </section>

      {/* ONDE ASSISTIR */}
      <section className="border-y border-border bg-esmeralda-900">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <p className="text-xs tracking-[0.3em] text-dourado-500 uppercase">Ao vivo no</p>
          <ul className="mt-6 grid gap-6 md:grid-cols-2">
            {lives.plataformas.map((p) => {
              const Icone = icones[p.key];
              return (
                <li key={p.key} className="flex flex-col rounded-2xl border border-border bg-esmeralda-950/60 p-8">
                  <div className="flex items-center gap-4">
                    <span className="flex size-12 items-center justify-center rounded-full bg-dourado-500 text-esmeralda-950">
                      <Icone className="size-5" aria-hidden />
                    </span>
                    <div>
                      <h2 className="font-serif text-2xl">{p.nome}</h2>
                      <p className="text-sm text-dourado-500">@prof.denise_santana</p>
                    </div>
                  </div>
                  <p className="mt-5 flex-1 text-muted-foreground">{p.texto}</p>
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonVariants({ size: "cta", variant: "outline", className: "mt-6 self-start" })}
                  >
                    {p.acao} <ArrowRight aria-hidden />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* COMO PARTICIPAR */}
      <section>
        <div className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="text-center font-serif text-3xl md:text-4xl">Como participar</h2>
          <ol className="mt-12 grid gap-8 md:grid-cols-3">
            {lives.passos.map((p, i) => (
              <li key={p.titulo} className="text-center">
                <span className="mx-auto flex size-14 items-center justify-center rounded-full border border-dourado-500 font-serif text-2xl text-dourado-500">
                  {i + 1}
                </span>
                <h3 className="mt-5 font-serif text-xl">{p.titulo}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* PONTE PARA A MASTERCLASS */}
      <section className="px-6 pb-24">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 rounded-3xl border border-dourado-500/40 bg-gradient-to-br from-esmeralda-800 to-esmeralda-950 p-10 text-center md:flex-row md:text-left">
          <div className="flex-1">
            <p className="text-xs tracking-[0.3em] text-dourado-500 uppercase">Quer ir além das lives?</p>
            <p className="mt-2 font-serif text-2xl">Masterclass Jornada Acadêmica rumo ao Mestrado 2027</p>
          </div>
          <Link href="/jornada-academica" className={buttonVariants({ size: "cta" })}>
            Conhecer a Masterclass <ArrowRight aria-hidden />
          </Link>
        </div>
      </section>
    </>
  );
}
