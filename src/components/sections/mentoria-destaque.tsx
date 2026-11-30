import Link from "next/link";
import { ArrowRight, GraduationCap } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { jornada } from "@/content/jornada";
import { cn } from "@/lib/utils";

// Chamada curta na home — a página completa fica em /jornada-academica.
export function MentoriaDestaque() {
  return (
    <section id="mentorias" className="dark scroll-mt-20 bg-esmeralda-900 text-foreground">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-20 md:grid-cols-[auto_1fr_auto]">
        <span className="flex size-20 items-center justify-center rounded-full border border-dourado-500 text-dourado-500">
          <GraduationCap className="size-9" aria-hidden />
        </span>
        <div>
          <p className="text-xs tracking-[0.3em] text-dourado-500 uppercase">Mentoria em destaque · {jornada.selo}</p>
          <h2 className="mt-2 font-serif text-3xl md:text-4xl">
            {jornada.titulo} <span className="font-script text-dourado-400">{jornada.conector}</span> {jornada.destino}
          </h2>
          <p className="mt-3 max-w-xl text-muted-foreground">{jornada.descricao}</p>
        </div>
        <Link href="/jornada-academica" className={cn(buttonVariants({ size: "cta" }), "btn-neon")}>
          Conhecer a Jornada Acadêmica <ArrowRight aria-hidden />
        </Link>
      </div>
    </section>
  );
}
