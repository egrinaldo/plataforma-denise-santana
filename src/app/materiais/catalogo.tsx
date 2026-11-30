"use client";

import { useState } from "react";
import { ArrowUpRight, Check, PlayCircle, X } from "lucide-react";
import { CapaCurso, CapaEbook } from "@/components/materiais/capas";
import { YouTubePlayer } from "@/components/materiais/youtube-player";
import { buttonVariants } from "@/components/ui/button";
import { categorias, type Categoria, type Produto } from "@/content/materiais";
import { cn } from "@/lib/utils";

function Card({ p }: { p: Produto }) {
  const [assistindo, setAssistindo] = useState(false);
  const ebook = p.tipo === "E-book";

  return (
    <li
      id={p.slug}
      className="group grid scroll-mt-28 overflow-hidden rounded-[2rem] border border-border bg-card shadow-sm transition-shadow hover:shadow-2xl hover:shadow-esmeralda-900/10 lg:grid-cols-[0.95fr_1.05fr]"
    >
      {/* Vitrine: capa ou vídeo */}
      <div
        className={cn(
          "relative flex items-center justify-center p-8 sm:p-10",
          ebook
            ? "bg-[radial-gradient(70%_70%_at_50%_40%,#f4ead8,#e4d6bc)]"
            : "bg-[radial-gradient(80%_80%_at_30%_20%,#235347,#071b18)]",
        )}
      >
        {assistindo && p.video ? (
          <div className="w-full">
            <YouTubePlayer id={p.video.id} titulo={p.video.titulo} />
            <button
              type="button"
              onClick={() => setAssistindo(false)}
              className="mx-auto mt-4 flex items-center gap-1.5 text-sm text-creme-100/80 hover:text-dourado-400"
            >
              <X className="size-4" aria-hidden /> Fechar vídeo e ver capa
            </button>
          </div>
        ) : ebook ? (
          <CapaEbook className="w-full max-w-[17rem]" />
        ) : (
          <CapaCurso className="w-full max-w-[17rem] transition-transform duration-500 group-hover:-rotate-1 group-hover:scale-[1.02]" />
        )}
      </div>

      {/* Informações */}
      <div className="flex flex-col p-8 sm:p-10">
        <div className="flex flex-wrap gap-2">
          {p.destaques.map((d) => (
            <span key={d} className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-esmeralda-800">
              {d}
            </span>
          ))}
        </div>
        <p className="mt-6 text-xs tracking-[0.25em] text-dourado-700 uppercase">{p.categoria}</p>
        <h2 className="mt-2 font-serif text-3xl leading-tight text-primary md:text-4xl">{p.titulo}</h2>
        <p className="mt-4 leading-relaxed text-muted-foreground">{p.descricao}</p>

        <ul className="mt-6 grid gap-x-6 gap-y-2.5 text-sm sm:grid-cols-2">
          {p.conteudo.map((c) => (
            <li key={c} className="flex gap-2.5">
              <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-salvia-200 text-esmeralda-800">
                <Check className="size-3" aria-hidden />
              </span>
              {c}
            </li>
          ))}
        </ul>
        <p className="mt-6 rounded-xl bg-secondary/60 px-4 py-3 text-sm">
          <span className="font-semibold text-primary">Para quem: </span>
          <span className="text-muted-foreground">{p.publico}</span>
        </p>

        <div className="mt-auto flex flex-wrap items-center gap-3 pt-8">
          <a href={p.href} target="_blank" rel="noopener noreferrer" className={buttonVariants({ size: "cta" })}>
            Quero este material <ArrowUpRight aria-hidden />
          </a>
          {p.video && !assistindo && (
            <button
              type="button"
              onClick={() => setAssistindo(true)}
              className={buttonVariants({ size: "cta", variant: "outline" })}
            >
              <PlayCircle aria-hidden /> Assistir apresentação
            </button>
          )}
        </div>
        <p className="mt-3 text-xs text-muted-foreground">Compra e acesso pela Hotmart</p>
      </div>
    </li>
  );
}

export function Catalogo({ produtos }: { produtos: Produto[] }) {
  const [filtro, setFiltro] = useState<Categoria | "Todos">("Todos");
  const lista = filtro === "Todos" ? produtos : produtos.filter((p) => p.categoria === filtro);

  return (
    <>
      <div className="sticky top-16 z-30 -mx-6 bg-background/85 px-6 py-4 backdrop-blur-md">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div role="group" aria-label="Filtrar por categoria" className="inline-flex max-w-full gap-1 overflow-x-auto rounded-full border border-border bg-card p-1 [scrollbar-width:none]">
            {(["Todos", ...categorias] as const).map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={filtro === c}
                onClick={() => setFiltro(c)}
                className={cn(
                  "shrink-0 rounded-full px-4 py-2 text-sm whitespace-nowrap transition-all",
                  filtro === c ? "bg-esmeralda-800 text-creme-100 shadow" : "text-esmeralda-800 hover:bg-secondary",
                )}
              >
                {c}
              </button>
            ))}
          </div>
          <p className="sr-only text-sm text-muted-foreground sm:not-sr-only" aria-live="polite">
            {lista.length} {lista.length === 1 ? "material" : "materiais"}
          </p>
        </div>
      </div>

      <ul className="mt-6 space-y-10">
        {lista.map((p) => (
          <Card key={p.slug} p={p} />
        ))}
      </ul>
    </>
  );
}
