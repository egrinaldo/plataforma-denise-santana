import Link from "next/link";
import { LogoSimbolo } from "@/components/logo";
import { SocialLinks } from "@/components/social-links";
import { siteConfig } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="dark border-t border-border bg-esmeralda-950 text-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-4">
            <LogoSimbolo className="h-14" />
            <div>
              <p className="text-[0.65rem] tracking-[0.35em] text-dourado-500 uppercase">Prof.ª Dr.ª</p>
              <p className="mt-1 font-serif text-2xl">Denise Santana</p>
            </div>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Enfermeira, professora e pesquisadora. Mentoria acadêmica para estudantes e profissionais da saúde.
          </p>
        </div>
        <div>
          <p className="text-sm font-medium">Navegação</p>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-dourado-500">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-medium">Redes sociais</p>
          <p className="mt-4 text-sm text-muted-foreground">@prof.denise_santana</p>
          <SocialLinks className="mt-4" />
        </div>
      </div>
      <div className="border-t border-border">
        <p className="mx-auto max-w-6xl px-6 py-6 text-xs text-muted-foreground">
          © {siteConfig.name}. Todos os direitos reservados. Política de privacidade e termos de uso em breve.
        </p>
      </div>
    </footer>
  );
}
