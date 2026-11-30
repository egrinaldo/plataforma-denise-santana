import Image from "next/image";
import { cn } from "@/lib/utils";

// Símbolo da marca: arco com o monograma DS (public/logo/logo-simbolo.svg).
export function LogoSimbolo({ className, priority }: { className?: string; priority?: boolean }) {
  return (
    <Image
      src="/logo/logo-simbolo.svg"
      alt=""
      aria-hidden
      width={120}
      height={152}
      priority={priority}
      className={cn("h-11 w-auto shrink-0", className)}
    />
  );
}
