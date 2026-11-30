import Image from "next/image";
import { SectionHeading } from "@/components/section-heading";
import { sobre, trajetoria } from "@/content/home";

export function Sobre() {
  return (
    <section id="sobre" className="scroll-mt-20 bg-background">
      <div className="mx-auto grid max-w-6xl gap-16 px-6 py-24 md:grid-cols-2 md:py-32">
        <div>
          <SectionHeading eyebrow="Trajetória" title={sobre.titulo} />
          <div className="mt-8 flex items-start gap-6">
            <Image
              src="/images/mentora/denise-jaleco-circular.webp"
              alt="Prof.ª Dr.ª Denise Santana de jaleco"
              width={140}
              height={140}
              className="hidden shrink-0 rounded-full ring-2 ring-dourado-500/60 ring-offset-4 ring-offset-background sm:block"
            />
            <div className="space-y-4 leading-relaxed text-muted-foreground">
              {sobre.paragrafos.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </div>
          <div className="mt-10">
            <p className="text-sm font-medium text-primary">Linhas de pesquisa</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {sobre.areasPesquisa.map((a) => (
                <li key={a} className="rounded-full border border-salvia-500/40 bg-salvia-200/30 px-4 py-1.5 text-sm text-esmeralda-800">
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <ol className="relative border-l border-dourado-500/40 pl-8 md:mt-4">
          {trajetoria.map((t, i) => (
            <li key={t.titulo} className="relative pb-10 last:pb-0">
              <span
                aria-hidden
                className="absolute top-1 -left-[2.55rem] flex size-5 items-center justify-center rounded-full border border-dourado-500 bg-background"
              >
                <span className="size-2 rounded-full bg-dourado-500" />
              </span>
              <p className="text-xs tracking-[0.25em] text-dourado-700 uppercase">Etapa {String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-1 font-serif text-xl text-primary">{t.titulo}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{t.instituicao}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
