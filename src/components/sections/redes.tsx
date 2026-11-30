import Link from "next/link";
import { ArrowRight, Radio } from "lucide-react";
import { SocialLinks } from "@/components/social-links";
import { buttonVariants } from "@/components/ui/button";
import { lives } from "@/content/lives";

// Chamada curta das lives (página completa em /lives) + contato.
export function Redes() {
  return (
    <section id="contato" className="dark relative isolate scroll-mt-20 overflow-hidden bg-esmeralda-950 text-foreground">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(50%_70%_at_50%_100%,rgba(40,100,81,0.45),transparent_70%)]" />
      <div className="mx-auto grid max-w-6xl gap-6 px-6 py-24 md:grid-cols-2">
        <Link
          href="/lives"
          className="group flex flex-col rounded-3xl border border-dourado-500/40 bg-esmeralda-900/60 p-8 transition-colors hover:border-dourado-500"
        >
          <span className="inline-flex items-center gap-2 text-xs tracking-[0.3em] text-dourado-500 uppercase">
            <Radio className="size-4" aria-hidden /> {lives.selo} · {lives.horario.inicio} às {lives.horario.fim}
          </span>
          <span className="mt-4 font-serif text-3xl">
            {lives.titulo} {lives.destaque}
          </span>
          <span className="mt-3 flex-1 text-muted-foreground">Encontros ao vivo no YouTube e no Instagram.</span>
          <span className={buttonVariants({ size: "cta", className: "mt-8 self-start" })}>
            Ver o ciclo de lives <ArrowRight aria-hidden className="transition-transform group-hover:translate-x-1" />
          </span>
        </Link>

        <div className="flex flex-col rounded-3xl border border-border p-8">
          <p className="text-xs tracking-[0.3em] text-dourado-500 uppercase">Contato</p>
          <p className="mt-4 font-serif text-3xl">Vamos conversar?</p>
          <p className="mt-3 flex-1 text-muted-foreground">
            Para mentorias e dúvidas, fale com a Prof.ª Denise pelo Instagram{" "}
            <a
              href="https://www.instagram.com/prof.denise_santana"
              target="_blank"
              rel="noopener noreferrer"
              className="text-dourado-500 underline-offset-4 hover:underline"
            >
              @prof.denise_santana
            </a>
            .
          </p>
          <SocialLinks withLabels className="mt-8" />
        </div>
      </div>
    </section>
  );
}
