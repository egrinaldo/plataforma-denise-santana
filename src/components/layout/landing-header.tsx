import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { LogoSimbolo } from "@/components/logo";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Props = {
  marca: React.ReactNode;
  cta?: { label: string; href: string; externo?: boolean };
  tema?: "claro" | "escuro";
};

// Cabeçalho próprio das páginas independentes (Jornada, Materiais, Lives).
export function LandingHeader({ marca, cta, tema = "claro" }: Props) {
  const escuro = tema === "escuro";
  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b backdrop-blur-md",
        escuro ? "dark border-border bg-esmeralda-950/85 text-foreground" : "border-dourado-500/30 bg-creme-100/90 text-esmeralda-900",
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6">
        <div className="flex min-w-0 items-center gap-3">
          <Link
            href="/"
            aria-label="Voltar ao site da Prof.ª Dr.ª Denise Santana"
            className={cn(
              "inline-flex size-9 items-center justify-center rounded-full border transition-colors hover:border-dourado-500 hover:text-dourado-500",
              escuro ? "border-border" : "border-esmeralda-900/20",
            )}
          >
            <ArrowLeft className="size-4" />
          </Link>
          <LogoSimbolo className="hidden h-9 sm:block" />
          <div className="min-w-0 leading-tight">{marca}</div>
        </div>
        {cta && (
          <a
            href={cta.href}
            {...(cta.externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className={cn(
              buttonVariants({ size: "lg" }),
              "rounded-full px-5",
              escuro ? "" : "bg-dourado-500! text-esmeralda-950! hover:bg-dourado-400!",
            )}
          >
            {cta.label}
          </a>
        )}
      </div>
    </header>
  );
}
