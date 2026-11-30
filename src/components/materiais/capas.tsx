import Image from "next/image";
import { Droplet, PlayCircle } from "lucide-react";
import { cn } from "@/lib/utils";

// Capas desenhadas em código: nítidas em qualquer tela e fáceis de trocar
// quando houver capas oficiais (PENDENTE).

export function CapaCurso({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative isolate aspect-[4/5] overflow-hidden rounded-2xl bg-esmeralda-950 shadow-2xl shadow-esmeralda-950/40 ring-1 ring-dourado-500/30",
        className,
      )}
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(90%_60%_at_100%_0%,rgba(212,170,82,0.35),transparent_60%),radial-gradient(70%_60%_at_0%_100%,rgba(40,100,81,0.7),transparent_70%)]"
      />
      <Image
        src="/images/mentora/denise-vestido-verde.webp"
        alt=""
        width={380}
        height={780}
        sizes="300px"
        className="absolute right-[-12%] bottom-0 -z-10 h-[88%] w-auto object-cover object-top [mask-image:linear-gradient(to_left,black_55%,transparent)]"
      />
      <div className="flex h-full flex-col justify-between p-6">
        <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-dourado-500 px-3 py-1 text-[0.65rem] font-bold tracking-widest text-esmeralda-950 uppercase">
          <PlayCircle className="size-3.5" aria-hidden /> Curso em vídeo
        </span>
        <div className="max-w-[70%]">
          <p className="font-serif text-[0.95rem] text-dourado-400">Como elaborar</p>
          <p className="font-serif text-4xl leading-[0.95] font-bold text-creme-100 uppercase">
            Artigo
            <br />
            Científico
          </p>
          <div aria-hidden className="mt-4 h-0.5 w-12 bg-dourado-500" />
          <p className="mt-3 font-script text-lg whitespace-nowrap text-dourado-400">Prof.ª Dr.ª Denise Santana</p>
        </div>
      </div>
    </div>
  );
}

export function CapaEbook({ className }: { className?: string }) {
  return (
    <div className={cn("group/livro flex items-center justify-center [perspective:1400px]", className)}>
      <div className="relative aspect-[3/4.2] w-[78%] transition-transform duration-700 [transform-style:preserve-3d] [transform:rotateY(-24deg)_rotateX(4deg)] group-hover/livro:[transform:rotateY(-8deg)]">
        {/* lombada */}
        <div
          aria-hidden
          className="absolute inset-y-0 left-0 w-5 origin-left bg-esmeralda-950 [transform:rotateY(90deg)_translateX(-100%)]"
        />
        {/* páginas */}
        <div aria-hidden className="absolute inset-y-1 right-0 w-4 translate-x-[3px] rounded-r bg-creme-200 [transform:translateZ(-8px)]" />
        {/* capa */}
        <div className="relative flex h-full flex-col overflow-hidden rounded-r-md rounded-l-sm bg-creme-100 shadow-[20px_30px_50px_-10px_rgba(7,27,24,0.55)]">
          <div aria-hidden className="absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/20 to-transparent" />
          <div className="bg-esmeralda-900 px-5 pt-5 pb-8 text-creme-100">
            <p className="text-[0.6rem] font-bold tracking-[0.3em] text-dourado-500 uppercase">E-book · Guia prático</p>
            <p className="mt-3 font-serif text-2xl leading-tight font-bold">
              Punção venosa
              <span className="block text-dourado-400">em crianças</span>
            </p>
          </div>
          <div className="relative -mt-6 flex justify-center">
            <span className="flex size-12 items-center justify-center rounded-full border-4 border-creme-100 bg-dourado-500 text-esmeralda-950">
              <Droplet className="size-5 fill-current" aria-hidden />
            </span>
          </div>
          <ul className="mt-3 space-y-1 px-5 text-center text-[0.65rem] text-esmeralda-800">
            <li>Passo a passo</li>
            <li>Dicas e orientações</li>
            <li>Segurança e conforto</li>
          </ul>
          <div className="mt-auto border-t border-dourado-500/40 px-5 py-3 text-center">
            <p className="font-script text-base text-dourado-700">Prof.ª Dr.ª Denise Santana</p>
          </div>
        </div>
      </div>
    </div>
  );
}
