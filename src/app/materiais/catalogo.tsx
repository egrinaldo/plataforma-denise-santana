"use client";

import { useState } from "react";
import { BookOpen, Check, ExternalLink, PlayCircle } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { categorias, type Categoria, type Produto } from "@/content/materiais";
import { cn } from "@/lib/utils";

export function Catalogo({ produtos }: { produtos: Produto[] }) {
  const [filtro, setFiltro] = useState<Categoria | "Todos">("Todos");
  const lista = filtro === "Todos" ? produtos : produtos.filter((p) => p.categoria === filtro);

  return (
    <>
      <div role="group" aria-label="Filtrar por categoria" className="flex flex-wrap gap-2">
        {(["Todos", ...categorias] as const).map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={filtro === c}
            onClick={() => setFiltro(c)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm transition-colors",
              filtro === c
                ? "border-esmeralda-800 bg-esmeralda-800 text-creme-100"
                : "border-border bg-card text-esmeralda-800 hover:border-esmeralda-800",
            )}
          >
            {c}
          </button>
        ))}
      </div>
      <p className="mt-4 text-sm text-muted-foreground" aria-live="polite">
        {lista.length} {lista.length === 1 ? "material" : "materiais"}
      </p>

      <ul className="mt-8 space-y-8">
        {lista.map((p) => {
          const Icone = p.tipo === "E-book" ? BookOpen : PlayCircle;
          return (
            <li
              key={p.slug}
              id={p.slug}
              className="grid scroll-mt-24 overflow-hidden rounded-3xl border border-border bg-card shadow-sm md:grid-cols-[0.8fr_1.2fr]"
            >
              <div className="relative flex min-h-64 flex-col justify-between overflow-hidden bg-esmeralda-900 p-8 text-creme-100">
                <div aria-hidden className="absolute inset-0 bg-[radial-gradient(80%_80%_at_100%_0%,rgba(212,170,82,0.28),transparent_70%)]" />
                <Icone aria-hidden strokeWidth={1} className="absolute -right-6 -bottom-6 size-48 text-dourado-500/15" />
                <div className="relative flex flex-wrap gap-2">
                  <span className="rounded-full bg-dourado-500 px-3 py-1 text-xs font-semibold text-esmeralda-950">{p.tipo}</span>
                  <span className="rounded-full border border-creme-100/30 px-3 py-1 text-xs">{p.categoria}</span>
                </div>
                <h2 className="relative mt-10 font-serif text-3xl leading-tight">{p.titulo}</h2>
              </div>

              <div className="flex flex-col p-8">
                <p className="leading-relaxed text-muted-foreground">{p.descricao}</p>
                <p className="mt-6 text-sm font-semibold text-primary">Conteúdo</p>
                <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
                  {p.conteudo.map((c) => (
                    <li key={c} className="flex gap-2">
                      <Check className="mt-0.5 size-4 shrink-0 text-salvia-500" aria-hidden />
                      {c}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-sm">
                  <span className="font-semibold text-primary">Para quem: </span>
                  <span className="text-muted-foreground">{p.publico}</span>
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-border pt-6">
                  <a href={p.href} target="_blank" rel="noopener noreferrer" className={buttonVariants({ size: "cta" })}>
                    Ver detalhes e comprar <ExternalLink aria-hidden />
                  </a>
                  <span className="text-xs text-muted-foreground">Compra e acesso pela Hotmart</span>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}
