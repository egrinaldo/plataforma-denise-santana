import { icones } from "@/components/icons";
import { SectionHeading } from "@/components/section-heading";
import { servicos } from "@/content/home";

export function Servicos() {
  return (
    <section id="servicos" className="scroll-mt-20 bg-creme-200">
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <SectionHeading
          align="center"
          eyebrow="Especialidades"
          title="Como posso apoiar sua trajetória"
          description="Da escolha do mestrado à prática profissional: orientação acadêmica e conteúdos construídos a partir da docência e da pesquisa."
        />
        <ul className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {servicos.map((s) => {
            const Icone = icones[s.icone];
            return (
              <li
                key={s.titulo}
                className="group rounded-2xl border border-border bg-card p-7 transition-all hover:-translate-y-1 hover:border-dourado-500/60 hover:shadow-xl hover:shadow-esmeralda-900/5"
              >
                <span className="flex size-12 items-center justify-center rounded-full bg-esmeralda-800 text-dourado-500 transition-colors group-hover:bg-dourado-500 group-hover:text-esmeralda-950">
                  <Icone className="size-5" aria-hidden />
                </span>
                <h3 className="mt-6 font-serif text-xl text-primary">{s.titulo}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.descricao}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
