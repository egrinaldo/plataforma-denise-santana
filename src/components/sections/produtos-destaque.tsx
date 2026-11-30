import Link from "next/link";
import { ArrowRight, BookOpen, PlayCircle } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { produtos } from "@/content/materiais";

// Chamada curta na home — o catálogo completo fica em /materiais.
export function ProdutosDestaque() {
  return (
    <section id="materiais" className="scroll-mt-20 bg-background">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading eyebrow="Infoprodutos" title="Materiais para estudar no seu ritmo" />
          <Link href="/materiais" className={buttonVariants({ size: "cta", variant: "outline", className: "self-start md:self-auto" })}>
            Ver todos os materiais <ArrowRight aria-hidden />
          </Link>
        </div>
        <ul className="mt-12 grid gap-5 md:grid-cols-2">
          {produtos.map((p) => {
            const Icone = p.tipo === "E-book" ? BookOpen : PlayCircle;
            return (
              <li key={p.slug}>
                <Link
                  href={`/materiais#${p.slug}`}
                  className="group flex h-full items-center gap-6 rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-0.5 hover:border-dourado-500/60 hover:shadow-lg"
                >
                  <span className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-esmeralda-900 text-dourado-500">
                    <Icone className="size-7" aria-hidden strokeWidth={1.5} />
                  </span>
                  <span className="flex-1">
                    <span className="text-xs tracking-[0.2em] text-dourado-700 uppercase">{p.tipo}</span>
                    <span className="mt-1 block font-serif text-xl text-primary">{p.titulo}</span>
                    <span className="mt-1 block text-sm text-muted-foreground">{p.resumo}</span>
                  </span>
                  <ArrowRight className="size-5 shrink-0 text-dourado-700 transition-transform group-hover:translate-x-1" aria-hidden />
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
