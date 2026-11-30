import { icones } from "@/components/icons";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

const redes = [
  { key: "youtube", label: "YouTube", href: siteConfig.social.youtube },
  { key: "instagram", label: "Instagram", href: siteConfig.social.instagram },
  { key: "tiktok", label: "TikTok", href: siteConfig.social.tiktok },
] as const;

export function SocialLinks({ withLabels = false, className }: { withLabels?: boolean; className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-3", className)}>
      {redes.map(({ key, label, href }) => {
        const Icone = icones[key];
        return (
          <li key={key}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${label} @prof.denise_santana`}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border border-current/20 text-sm transition-colors hover:border-dourado-500 hover:text-dourado-500",
                withLabels ? "px-4 py-2.5" : "size-10 justify-center",
              )}
            >
              <Icone className="size-4" aria-hidden />
              {withLabels && <span>{label}</span>}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
