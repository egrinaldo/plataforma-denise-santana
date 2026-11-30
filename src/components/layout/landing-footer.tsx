import Link from "next/link";
import { SocialLinks } from "@/components/social-links";

export function LandingFooter() {
  return (
    <footer className="dark bg-esmeralda-950 text-foreground">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 py-10 text-center md:flex-row md:text-left">
        <div>
          <Link href="/" className="font-serif text-lg hover:text-dourado-500">
            Prof.ª Dr.ª Denise Santana
          </Link>
          <p className="mt-1 text-xs text-muted-foreground">Enfermeira, professora e pesquisadora · @prof.denise_santana</p>
        </div>
        <SocialLinks />
      </div>
    </footer>
  );
}
