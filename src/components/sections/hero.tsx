import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { hero } from "@/content/home";

export function Hero() {
  return (
    <section className="dark relative isolate overflow-hidden bg-esmeralda-950 text-foreground">
      {/* luz e textura */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(60%_60%_at_75%_40%,rgba(40,100,81,0.55),transparent_70%),radial-gradient(40%_50%_at_10%_90%,rgba(212,170,82,0.10),transparent_70%)]"
      />
      <p
        aria-hidden
        className="pointer-events-none absolute -bottom-6 left-1/2 -z-10 -translate-x-1/2 font-serif text-[18vw] leading-none whitespace-nowrap text-white/[0.035] select-none md:text-[13rem]"
      >
        DENISE SANTANA
      </p>

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 pt-32 pb-20 md:grid-cols-[1.15fr_0.85fr] md:pt-40 md:pb-28">
        <div>
          <p className="text-xs tracking-[0.35em] text-dourado-500 uppercase">{hero.eyebrow}</p>
          <h1 className="mt-6 font-serif text-[2.6rem] leading-[1.08] text-balance md:text-6xl">
            {hero.title}
          </h1>
          <p className="mt-3 font-script text-3xl text-dourado-400 md:text-4xl">{hero.signature}</p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">
            {hero.subtitle}
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href="/#mentorias" className={buttonVariants({ size: "cta" })}>
              Conhecer a Jornada Mestrado 2027 <ArrowRight aria-hidden />
            </Link>
            <Link href="/#materiais" className={buttonVariants({ size: "cta", variant: "outline" })}>
              Ver materiais
            </Link>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-sm">
          <div
            aria-hidden
            className="absolute inset-0 translate-x-4 translate-y-4 rounded-t-full border border-dourado-500/50"
          />
          <div className="relative overflow-hidden rounded-t-full border border-dourado-500/70 bg-esmeralda-900 p-2">
            <Image
              src="/images/mentora/denise-vestido-verde.webp"
              alt="Prof.ª Dr.ª Denise Santana sorrindo, de vestido verde"
              width={380}
              height={780}
              priority
              sizes="(min-width: 768px) 384px, 90vw"
              className="aspect-[4/5.4] w-full rounded-t-full object-cover object-top"
            />
          </div>
          <div className="absolute -bottom-5 -left-4 rounded-2xl border border-border bg-esmeralda-900/90 px-5 py-4 shadow-2xl backdrop-blur md:-left-10">
            <p className="font-serif text-lg leading-tight">Prof.ª Dr.ª Denise Santana</p>
            <p className="mt-1 text-xs tracking-wide text-dourado-500">Enfermeira · Pós-doutora em Enfermagem</p>
          </div>
        </div>
      </div>
    </section>
  );
}
