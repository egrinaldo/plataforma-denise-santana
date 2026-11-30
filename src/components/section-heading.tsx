import { cn } from "@/lib/utils";

type Props = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({ eyebrow, title, description, align = "left", className }: Props) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      <p className="text-xs font-medium tracking-[0.3em] text-dourado-700 uppercase dark:text-dourado-500">
        {eyebrow}
      </p>
      <h2 className="mt-3 font-serif text-3xl leading-tight text-balance text-primary md:text-[2.6rem] dark:text-foreground">
        {title}
      </h2>
      <div
        aria-hidden
        className={cn("mt-5 h-px w-16 bg-dourado-500", align === "center" && "mx-auto")}
      />
      {description && (
        <p className="mt-5 text-base leading-relaxed text-pretty text-muted-foreground md:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
