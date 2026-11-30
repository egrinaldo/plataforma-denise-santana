import { ArrowRight } from "lucide-react";
import { icones } from "@/components/icons";
import { SectionHeading } from "@/components/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { masterclass } from "@/content/home";

export function MentoriaDestaque() {
  return (
    <section id="mentorias" className="dark relative isolate scroll-mt-20 overflow-hidden bg-esmeralda-900 text-foreground">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(50%_60%_at_100%_0%,rgba(212,170,82,0.12),transparent_70%)]"
      />
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <SectionHeading
          eyebrow="Mentoria em destaque"
          title={masterclass.titulo}
          description={`${masterclass.chamada} ${masterclass.descricao}`}
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.3fr_1fr]">
          <ul className="grid gap-4 sm:grid-cols-3">
            {masterclass.pilares.map((p, i) => {
              const Icone = icones[p.icone];
              return (
                <li key={p.texto} className="rounded-2xl border border-border bg-esmeralda-950/50 p-6 backdrop-blur">
                  <div className="flex items-center justify-between">
                    <Icone className="size-6 text-dourado-500" aria-hidden />
                    <span className="font-serif text-3xl text-white/10">0{i + 1}</span>
                  </div>
                  <p className="mt-6 leading-snug">{p.texto}</p>
                </li>
              );
            })}
          </ul>

          <div className="rounded-2xl border border-dourado-500/50 bg-gradient-to-b from-esmeralda-800 to-esmeralda-950 p-8 shadow-2xl">
            <span className="inline-block rounded-full border border-dourado-500/60 px-3 py-1 text-xs tracking-[0.3em] text-dourado-500 uppercase">
              {masterclass.selo}
            </span>
            <dl className="mt-6 space-y-4">
              {masterclass.detalhes.map((d) => {
                const Icone = icones[d.icone];
                return (
                  <div key={d.rotulo} className="flex items-center gap-4">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-esmeralda-950 text-dourado-500">
                      <Icone className="size-4" aria-hidden />
                    </span>
                    <div>
                      <dt className="text-xs tracking-wider text-muted-foreground uppercase">{d.rotulo}</dt>
                      <dd className="font-medium">{d.valor}</dd>
                    </div>
                  </div>
                );
              })}
            </dl>
            <p className="mt-6 border-t border-border pt-5 text-sm text-muted-foreground">
              Facilitadora: <span className="text-foreground">Prof.ª Dr.ª Denise Santana</span>
            </p>
            <a
              href={masterclass.ctaHref}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ size: "cta", className: "mt-6 w-full" })}
            >
              {masterclass.cta} <ArrowRight aria-hidden />
            </a>
            <p className="mt-3 text-center text-xs text-muted-foreground">Inscrições pelo link na bio do Instagram</p>
          </div>
        </div>
      </div>
    </section>
  );
}
