import { credenciais } from "@/content/home";

export function Credenciais() {
  return (
    <section aria-label="Credenciais" className="border-y border-esmeralda-800 bg-esmeralda-900 text-creme-200">
      <ul className="mx-auto grid max-w-6xl grid-cols-1 divide-esmeralda-800 px-6 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x">
        {credenciais.map((c) => (
          <li key={c.valor} className="py-7 lg:px-7 lg:first:pl-0">
            <p className="font-serif text-2xl text-dourado-500">{c.valor}</p>
            <p className="mt-1 text-sm leading-snug text-salvia-200">{c.rotulo}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
