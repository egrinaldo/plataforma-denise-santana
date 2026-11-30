import { LandingFooter } from "@/components/layout/landing-footer";
import { LandingHeader } from "@/components/layout/landing-header";
import { jornada } from "@/content/jornada";

export default function JornadaLayout({ children }: LayoutProps<"/jornada-academica">) {
  return (
    <div className="flex flex-1 flex-col bg-creme-100">
      <LandingHeader
        marca={
          <>
            <span className="block font-serif text-base whitespace-nowrap sm:text-lg">Jornada Acadêmica</span>
            <span className="hidden font-script text-base text-dourado-700 sm:block">rumo ao Mestrado 2027</span>
          </>
        }
        cta={{ label: "Inscrever-me", href: jornada.ctaHref, externo: true }}
      />
      <main className="flex-1">{children}</main>
      <LandingFooter />
    </div>
  );
}
