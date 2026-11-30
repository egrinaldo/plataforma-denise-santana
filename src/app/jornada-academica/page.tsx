import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, GraduationCap } from "lucide-react";
import { icones } from "@/components/icons";
import { buttonVariants } from "@/components/ui/button";
import { jornada } from "@/content/jornada";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Jornada Acadêmica rumo ao Mestrado 2027",
  description: `${jornada.chamada} ${jornada.descricao} Masterclass com a Prof.ª Dr.ª Denise Santana.`,
};

const ctaDourado = cn(
  buttonVariants({ size: "cta" }),
  "bg-dourado-500 text-esmeralda-950 shadow-lg shadow-dourado-700/20 hover:bg-dourado-400",
);

function Divisor({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("flex items-center gap-2", className)}>
      <span className="size-1.5 rounded-full bg-dourado-500" />
      <span className="h-px flex-1 bg-gradient-to-r from-dourado-500 to-dourado-500/20" />
      <span className="size-1.5 rounded-full bg-dourado-500" />
    </div>
  );
}

export default function JornadaPage() {
  return (
    <>
      {/* HERO — inspirado na arte oficial da Masterclass */}
      <section className="relative isolate overflow-hidden">
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[radial-gradient(60%_70%_at_85%_30%,rgba(212,170,82,0.18),transparent_70%)]"
        />
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 pt-14 pb-20 md:grid-cols-[1.1fr_0.9fr] md:pt-20">
          <div>
            <span className="inline-flex items-center gap-3 rounded-full border border-dourado-500 bg-gradient-to-r from-dourado-400/40 to-transparent py-1 pr-5 pl-1">
              <span className="flex size-9 items-center justify-center rounded-full bg-esmeralda-900 text-dourado-500">
                <GraduationCap className="size-4" aria-hidden />
              </span>
              <span className="text-sm font-semibold tracking-[0.25em] text-esmeralda-900 uppercase">{jornada.selo}</span>
            </span>

            <h1 className="mt-8 text-esmeralda-900">
              <span className="block font-serif text-5xl leading-none font-bold tracking-tight uppercase md:text-7xl">
                {jornada.titulo}
              </span>
              <span className="mt-2 block font-script text-5xl text-dourado-700 md:text-6xl">{jornada.conector}</span>
              <span className="block font-serif text-4xl font-bold tracking-tight uppercase md:text-6xl">{jornada.destino}</span>
            </h1>
            <Divisor className="mt-6 max-w-md" />

            <p className="mt-6 text-lg font-semibold text-esmeralda-900">{jornada.chamada}</p>
            <p className="mt-1 max-w-md text-lg text-esmeralda-800/80">{jornada.descricao}</p>

            <dl className="mt-8 grid max-w-lg grid-cols-3 divide-x divide-dourado-500/40">
              {jornada.detalhes.map((d) => {
                const Icone = icones[d.icone];
                return (
                  <div key={d.rotulo} className="flex flex-col items-center px-2 text-center first:pl-0">
                    <span className="flex size-12 items-center justify-center rounded-full border-2 border-dourado-500 bg-esmeralda-900 text-creme-100">
                      <Icone className="size-5" aria-hidden />
                    </span>
                    <dt className="mt-2 text-xs font-medium tracking-wider text-esmeralda-800 uppercase">{d.rotulo}</dt>
                    <dd className="text-sm font-bold text-esmeralda-900 sm:text-base">{d.valor}</dd>
                  </div>
                );
              })}
            </dl>

            <div className="mt-10 flex flex-col items-start gap-2">
              <a href={jornada.ctaHref} target="_blank" rel="noopener noreferrer" className={ctaDourado}>
                {jornada.cta} <ArrowRight aria-hidden />
              </a>
              <p className="text-xs text-esmeralda-800/70">{jornada.ctaNota}</p>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-sm">
            <div className="overflow-hidden rounded-t-full border-4 border-esmeralda-900 shadow-2xl shadow-esmeralda-900/20">
              <Image
                src="/images/mentora/denise-vestido-verde.webp"
                alt="Prof.ª Dr.ª Denise Santana, facilitadora da Masterclass"
                width={380}
                height={780}
                priority
                sizes="(min-width: 768px) 384px, 90vw"
                className="aspect-[4/5.4] w-full object-cover object-top"
              />
            </div>
            <div className="absolute -top-4 -right-3 flex size-32 flex-col items-center justify-center rounded-full border-4 border-creme-100 bg-gradient-to-br from-dourado-400 to-dourado-500 text-center text-esmeralda-950 shadow-xl md:-right-10">
              <GraduationCap className="size-6" aria-hidden />
              <span className="mt-1 text-[0.7rem] font-bold uppercase">{jornada.sloganSelo.linha1}</span>
              <span className="font-script text-base leading-none">{jornada.sloganSelo.script}</span>
              <span className="text-[0.7rem] font-bold uppercase">{jornada.sloganSelo.linha2}</span>
            </div>
            <div className="absolute -bottom-6 -left-3 rounded-xl bg-esmeralda-900 px-5 py-3 text-creme-100 shadow-xl md:-left-8">
              <span className="block font-script text-lg leading-none text-dourado-400">facilitadora:</span>
              <span className="block font-semibold">Prof.ª Dr.ª Denise Santana</span>
            </div>
          </div>
        </div>
      </section>

      {/* PILARES */}
      <section className="bg-esmeralda-900 text-creme-100">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <p className="text-center text-xs tracking-[0.3em] text-dourado-500 uppercase">O que você vai construir</p>
          <h2 className="mt-3 text-center font-serif text-3xl md:text-4xl">Três passos rumo à aprovação</h2>
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {jornada.pilares.map((p, i) => {
              const Icone = icones[p.icone];
              return (
                <li key={p.titulo} className="relative rounded-2xl border border-dourado-500/30 bg-esmeralda-950/40 p-8">
                  <span className="absolute top-6 right-6 font-serif text-5xl text-dourado-500/20">{i + 1}</span>
                  <span className="flex size-14 items-center justify-center rounded-full border border-dourado-500 text-dourado-500">
                    <Icone className="size-6" aria-hidden />
                  </span>
                  <h3 className="mt-6 font-serif text-xl">{p.titulo}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-salvia-200">{p.texto}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* PARA QUEM É + FACILITADORA */}
      <section>
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-20 md:grid-cols-2">
          <div className="rounded-3xl border border-dourado-500/40 bg-white p-8 md:p-10">
            <p className="text-xs tracking-[0.3em] text-dourado-700 uppercase">Para quem é</p>
            <h2 className="mt-3 font-serif text-3xl text-esmeralda-900">Esta Masterclass é para você</h2>
            <ul className="mt-8 space-y-5">
              {jornada.publico.map((item) => (
                <li key={item} className="flex gap-4">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-esmeralda-900 text-dourado-500">
                    <Check className="size-3.5" aria-hidden />
                  </span>
                  <span className="text-esmeralda-900">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl bg-creme-200 p-8 md:p-10">
            <div className="flex items-center gap-5">
              <Image
                src="/images/mentora/denise-jaleco-circular.webp"
                alt="Prof.ª Dr.ª Denise Santana"
                width={96}
                height={96}
                className="rounded-full ring-2 ring-dourado-500 ring-offset-2 ring-offset-creme-200"
              />
              <div>
                <p className="font-script text-2xl text-dourado-700">facilitadora</p>
                <h2 className="font-serif text-2xl text-esmeralda-900">Prof.ª Dr.ª Denise Santana</h2>
              </div>
            </div>
            <ul className="mt-8 space-y-3 text-esmeralda-900">
              {jornada.facilitadora.map((f) => (
                <li key={f} className="flex gap-3 text-sm">
                  <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-dourado-500" />
                  {f}
                </li>
              ))}
            </ul>
            <Link href="/#sobre" className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-esmeralda-800 underline-offset-4 hover:underline">
              Conheça a trajetória completa <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="bg-gradient-to-b from-creme-100 to-creme-200">
        <div className="mx-auto max-w-3xl px-6 pb-24 text-center">
          <Divisor className="mx-auto max-w-xs" />
          <p className="mt-8 font-serif text-3xl text-esmeralda-900 md:text-4xl">
            O mestrado <span className="font-script text-4xl text-dourado-700 md:text-5xl">começa com uma</span> decisão.
          </p>
          <p className="mt-4 text-esmeralda-800/80">{jornada.chamada}</p>
          <a href={jornada.ctaHref} target="_blank" rel="noopener noreferrer" className={cn(ctaDourado, "mt-8")}>
            {jornada.cta} <ArrowRight aria-hidden />
          </a>
        </div>
      </section>
    </>
  );
}
