import { LandingFooter } from "@/components/layout/landing-footer";
import { LandingHeader } from "@/components/layout/landing-header";
import { siteConfig } from "@/config/site";

export default function LivesLayout({ children }: LayoutProps<"/lives">) {
  return (
    <div className="dark flex flex-1 flex-col bg-esmeralda-950 text-foreground">
      <LandingHeader
        tema="escuro"
        marca={
          <>
            <span className="block text-[0.65rem] tracking-[0.3em] text-dourado-500 uppercase">Ciclo de lives</span>
            <span className="block font-serif text-base whitespace-nowrap sm:text-lg">Rumo ao Mestrado 2027</span>
          </>
        }
        cta={{ label: "Assistir", href: siteConfig.social.youtube, externo: true }}
      />
      <main className="flex-1">{children}</main>
      <LandingFooter />
    </div>
  );
}
