import { BookOpen, Check, ExternalLink, PlayCircle } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { produtos } from "@/content/home";

export function ProdutosDestaque() {
  return (
    <section id="materiais" className="scroll-mt-20 bg-background">
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <SectionHeading
          eyebrow="Infoprodutos"
          title="Materiais para estudar no seu ritmo"
          description="Conteúdos práticos sobre escrita científica e enfermagem pediátrica."
        />
        <ul className="mt-14 grid gap-6 md:grid-cols-2">
          {produtos.map((p) => {
            const Icone = p.tipo === "E-book" ? BookOpen : PlayCircle;
            return (
              <li key={p.slug} className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
                <div className="relative flex h-44 items-end overflow-hidden bg-esmeralda-900 p-7">
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-[radial-gradient(70%_90%_at_90%_10%,rgba(212,170,82,0.25),transparent_70%)]"
                  />
                  <Icone aria-hidden className="absolute top-6 right-6 size-16 text-dourado-500/30" strokeWidth={1} />
                  <div className="relative">
                    <span className="text-xs tracking-[0.3em] text-dourado-500 uppercase">{p.tipo}</span>
                    <h3 className="mt-2 font-serif text-2xl leading-tight text-creme-100">{p.titulo}</h3>
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <p className="leading-relaxed text-muted-foreground">{p.descricao}</p>
                  <ul className="mt-5 mb-8 space-y-2 text-sm">
                    {p.topicos.map((t) => (
                      <li key={t} className="flex gap-2">
                        <Check className="mt-0.5 size-4 shrink-0 text-salvia-500" aria-hidden />
                        {t}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonVariants({ size: "cta", className: "mt-auto self-start" })}
                  >
                    Saiba mais <ExternalLink aria-hidden />
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
