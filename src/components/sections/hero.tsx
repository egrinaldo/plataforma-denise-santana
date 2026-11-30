import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { hero } from "@/content/home";
import { cn } from "@/lib/utils";

export function Hero() {
  return (
    <section className="dark relative isolate overflow-hidden bg-esmeralda-950 text-foreground">
      {/* luz e textura */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 hidden bg-[radial-gradient(60%_60%_at_75%_40%,rgba(40,100,81,0.55),transparent_70%),radial-gradient(40%_50%_at_10%_90%,rgba(212,170,82,0.10),transparent_70%)] md:block"
      />

      {/* Celular e tablet: a foto vira o fundo do topo e o texto fica sobre ela */}
      <div className="absolute inset-x-0 top-16 -z-10 h-[66svh] max-h-[600px] md:hidden">
        <Image
          src="/images/mentora/denise-vestido-verde.webp"
          alt="Prof.ª Dr.ª Denise Santana sorrindo, de vestido verde"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[50%_8%]"
        />
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_bottom,rgb(7_27_24/0.55)_0%,rgb(7_27_24/0)_18%,rgb(7_27_24/0.15)_45%,rgb(7_27_24/0.85)_78%,#071b18_100%)]" />
      </div>

      {/* Marca d'água: dimensionada para caber inteira na largura da tela */}
      <p
        aria-hidden
        className="pointer-events-none absolute bottom-3 left-1/2 -z-10 hidden -translate-x-1/2 font-serif text-[9.5vw] leading-none whitespace-nowrap text-white/[0.04] select-none md:block xl:text-[8.5rem]"
      >
        DENISE SANTANA
      </p>

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 pt-[46svh] pb-16 md:grid-cols-[1.15fr_0.85fr] md:pt-40 md:pb-28">
        <div>
          <p className="text-xs tracking-[0.35em] text-dourado-500 uppercase">{hero.eyebrow}</p>
          <h1 className="mt-4 font-serif text-[2.4rem] leading-[1.08] text-balance sm:text-5xl md:mt-6 md:text-6xl">
            {hero.title}
          </h1>
          <p className="mt-3 font-script text-3xl text-dourado-400 md:text-4xl">{hero.signature}</p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">
            {hero.subtitle}
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href="/jornada-academica" className={cn(buttonVariants({ size: "cta" }), "btn-neon")}>
              Conhecer a Jornada Acadêmica <ArrowRight aria-hidden />
            </Link>
            <Link href="/materiais" className={buttonVariants({ size: "cta", variant: "outline" })}>
              Ver materiais
            </Link>
          </div>
        </div>

        {/* Computador: foto em arco ao lado do texto */}
        <div className="relative mx-auto hidden w-full max-w-sm md:block">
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
              sizes="384px"
              className="aspect-[4/5.4] w-full rounded-t-full object-cover object-top"
            />
          </div>
          <div className="absolute -bottom-5 left-3 right-3 rounded-2xl lg:right-auto border border-border bg-esmeralda-900/90 px-5 py-4 shadow-2xl backdrop-blur lg:-left-10">
            <p className="font-serif text-base leading-tight lg:text-lg lg:whitespace-nowrap">Prof.ª Dr.ª Denise Santana</p>
            <p className="mt-1 hidden text-xs tracking-wide text-dourado-500 lg:block">Enfermeira · Pós-doutora em Enfermagem</p>
          </div>
        </div>
      </div>
    </section>
  );
}
