"use client";

import Image from "next/image";
import { useState } from "react";
import { Play } from "lucide-react";
import { cn } from "@/lib/utils";

// Player "leve": mostra a miniatura e só carrega o YouTube ao clicar
// (mais rápido e sem cookies de terceiros antes da interação — LGPD).
export function YouTubePlayer({ id, titulo, className }: { id: string; titulo: string; className?: string }) {
  const [ativo, setAtivo] = useState(false);

  return (
    <div className={cn("relative aspect-video overflow-hidden rounded-2xl bg-esmeralda-950", className)}>
      {ativo ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={titulo}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 size-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => setAtivo(true)}
          aria-label={`Assistir: ${titulo}`}
          className="group absolute inset-0 size-full"
        >
          <Image
            src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
            alt=""
            fill
            sizes="(min-width: 1024px) 560px, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-esmeralda-950/90 via-esmeralda-950/20 to-transparent" />
          <span className="absolute top-1/2 left-1/2 flex size-18 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-dourado-500 text-esmeralda-950 shadow-2xl shadow-black/40 transition-transform group-hover:scale-110">
            <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-dourado-500/40" />
            <Play className="relative ml-1 size-7 fill-current" />
          </span>
          <span className="absolute right-5 bottom-4 left-5 text-left text-sm font-medium text-creme-100">{titulo}</span>
        </button>
      )}
    </div>
  );
}
