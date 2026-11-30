import Image from "next/image";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

// Página provisória da Etapa 2: confirma ambiente, tokens e imagens.
// Será substituída pela home definitiva na Etapa 3.

const cores = [
  ["esmeralda-950", "bg-esmeralda-950", "#071B18"],
  ["esmeralda-900", "bg-esmeralda-900", "#0B2B26"],
  ["esmeralda-800", "bg-esmeralda-800", "#123C35"],
  ["esmeralda-700", "bg-esmeralda-700", "#235347"],
  ["esmeralda-600", "bg-esmeralda-600", "#286451"],
  ["salvia-500", "bg-salvia-500", "#638B72"],
  ["salvia-300", "bg-salvia-300", "#8EB69B"],
  ["salvia-200", "bg-salvia-200", "#B8C8A7"],
  ["creme-200", "bg-creme-200", "#F4EAD8"],
  ["dourado-500", "bg-dourado-500", "#D4AA52"],
] as const;

export default function Home() {
  return (
    <main className="flex-1">
      <section className="dark bg-background text-foreground">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-20 md:grid-cols-[1fr_auto]">
          <div>
            <p className="text-sm tracking-[0.3em] text-dourado-500 uppercase">
              Ambiente pronto · Etapa 2
            </p>
            <h1 className="mt-4 font-serif text-4xl leading-tight md:text-6xl">
              {siteConfig.name}
            </h1>
            <p className="mt-2 font-script text-4xl text-dourado-400">
              Planeje hoje, conquiste amanhã
            </p>
            <p className="mt-6 max-w-xl text-muted-foreground">
              Esta é uma página técnica de verificação. O layout definitivo
              será construído na Etapa 3.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg">Botão primário</Button>
              <Button size="lg" variant="outline">
                Botão secundário
              </Button>
            </div>
          </div>
          <Image
            src="/images/mentora/denise-jaleco-circular.webp"
            alt="Prof.ª Dr.ª Denise Santana de jaleco"
            width={320}
            height={320}
            priority
            className="rounded-full ring-2 ring-dourado-500/60"
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="font-serif text-3xl text-primary">Paleta aprovada</h2>
        <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-5">
          {cores.map(([nome, classe, hex]) => (
            <li key={nome} className="overflow-hidden rounded-xl border bg-card">
              <div className={`h-20 ${classe}`} />
              <div className="p-3 text-sm">
                <p className="font-medium">{nome}</p>
                <p className="text-muted-foreground">{hex}</p>
              </div>
            </li>
          ))}
        </ul>

        <h2 className="mt-16 font-serif text-3xl text-primary">Tipografia</h2>
        <div className="mt-6 space-y-3">
          <p className="font-serif text-3xl">Playfair Display — títulos</p>
          <p className="text-lg">Inter — textos, menus e botões.</p>
          <p className="font-script text-3xl text-dourado-700">Great Vibes — detalhes</p>
        </div>

        <h2 className="mt-16 font-serif text-3xl text-primary">Imagens otimizadas</h2>
        <div className="mt-6 flex flex-wrap gap-6">
          <Image
            src="/images/mentora/denise-vestido-verde.webp"
            alt="Prof.ª Dr.ª Denise Santana de vestido verde"
            width={190}
            height={390}
            className="rounded-xl"
          />
          <Image
            src="/images/produtos/arte-masterclass-mestrado-2027.webp"
            alt="Arte da Masterclass Jornada Acadêmica rumo ao Mestrado 2027"
            width={300}
            height={389}
            className="rounded-xl"
          />
        </div>
      </section>
    </main>
  );
}
