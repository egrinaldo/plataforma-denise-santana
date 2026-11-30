import { SectionHeading } from "@/components/section-heading";
import { SocialLinks } from "@/components/social-links";
import { lives } from "@/content/home";

export function Redes() {
  return (
    <section id="contato" className="dark relative isolate scroll-mt-20 overflow-hidden bg-esmeralda-950 text-foreground">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(50%_70%_at_50%_100%,rgba(40,100,81,0.45),transparent_70%)]"
      />
      <div className="mx-auto max-w-3xl px-6 py-24 text-center md:py-32">
        <SectionHeading align="center" eyebrow="Ao vivo e nas redes" title={lives.titulo} description={lives.descricao} />
        <SocialLinks withLabels className="mt-10 justify-center" />
        <p className="mt-10 text-sm text-muted-foreground">
          Para mentorias e dúvidas, fale comigo pelo Instagram{" "}
          <a
            href="https://www.instagram.com/prof.denise_santana"
            target="_blank"
            rel="noopener noreferrer"
            className="text-dourado-500 underline-offset-4 hover:underline"
          >
            @prof.denise_santana
          </a>
          .
        </p>
      </div>
    </section>
  );
}
