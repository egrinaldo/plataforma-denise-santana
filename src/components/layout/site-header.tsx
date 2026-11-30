"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { LogoSimbolo } from "@/components/logo";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [aberto, setAberto] = useState(false);
  const [rolou, setRolou] = useState(false);

  useEffect(() => {
    const onScroll = () => setRolou(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "dark fixed inset-x-0 top-0 z-50 text-foreground transition-colors duration-300",
        rolou || aberto ? "border-b border-border bg-esmeralda-950/90 backdrop-blur-md" : "bg-transparent",
      )}
    >
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="group flex items-center gap-3 leading-none" onClick={() => setAberto(false)}>
          <LogoSimbolo priority className="ring-0" />
          <span>
          <span className="block text-[0.65rem] tracking-[0.35em] text-dourado-500 uppercase">
            Prof.ª Dr.ª
          </span>
          <span className="mt-1 block font-serif text-xl">Denise Santana</span>
          </span>
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-7 lg:flex">
          {siteConfig.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-foreground/80 transition-colors hover:text-dourado-500"
            >
              {item.label}
            </Link>
          ))}
          <Link href="/jornada-academica" className={cn(buttonVariants({ size: "lg" }), "btn-neon rounded-full px-5")}>
            Jornada Acadêmica
          </Link>
        </nav>

        <button
          type="button"
          className="inline-flex size-10 items-center justify-center rounded-full border border-border lg:hidden"
          aria-expanded={aberto}
          aria-controls="menu-mobile"
          aria-label={aberto ? "Fechar menu" : "Abrir menu"}
          onClick={() => setAberto((v) => !v)}
        >
          {aberto ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {aberto && (
        <nav id="menu-mobile" aria-label="Menu móvel" className="border-t border-border px-6 pb-6 lg:hidden">
          <ul className="flex flex-col py-2">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setAberto(false)}
                  className="block border-b border-border py-4 font-serif text-lg"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/jornada-academica"
            onClick={() => setAberto(false)}
            className={cn(buttonVariants({ size: "cta" }), "btn-neon mt-4 w-full")}
          >
            Jornada Acadêmica
          </Link>
        </nav>
      )}
    </header>
  );
}
