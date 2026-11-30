import { Quote } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { depoimentos } from "@/content/home";

// Só exibe depoimentos reais e autorizados. Sem conteúdo, a seção não aparece
// em produção; em desenvolvimento mostra um aviso de pendência.
export function Depoimentos() {
  if (depoimentos.length === 0) {
    if (process.env.NODE_ENV !== "development") return null;
    return (
      <section aria-label="Depoimentos (pendente)" className="bg-creme-200">
        <div className="mx-auto max-w-6xl px-6 py-12">
          <p className="rounded-2xl border-2 border-dashed border-dourado-700/40 p-6 text-center text-sm text-dourado-700">
            Seção de depoimentos pronta, oculta até recebermos depoimentos com autorização por escrito.
            <br />(aviso visível apenas no ambiente local)
          </p>
        </div>
      </section>
    );
  }

  return (
    <section aria-label="Depoimentos" className="bg-creme-200">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <SectionHeading align="center" eyebrow="Depoimentos" title="Quem já caminhou comigo" />
        <ul className="mt-14 grid gap-6 md:grid-cols-3">
          {depoimentos.map((d) => (
            <li key={d.nome} className="rounded-2xl border border-border bg-card p-7">
              <Quote className="size-6 text-dourado-500" aria-hidden />
              <p className="mt-4 leading-relaxed">{d.texto}</p>
              <p className="mt-6 font-medium text-primary">{d.nome}</p>
              <p className="text-sm text-muted-foreground">{d.contexto}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
