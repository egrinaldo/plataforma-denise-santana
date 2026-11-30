import { LandingFooter } from "@/components/layout/landing-footer";
import { LandingHeader } from "@/components/layout/landing-header";

export default function MateriaisLayout({ children }: LayoutProps<"/materiais">) {
  return (
    <div className="flex flex-1 flex-col bg-background">
      <LandingHeader
        marca={
          <>
            <span className="block text-[0.6rem] tracking-[0.25em] whitespace-nowrap text-dourado-700 uppercase">Prof.ª Dr.ª Denise Santana</span>
            <span className="block font-serif text-lg">Materiais</span>
          </>
        }
      />
      <main className="flex-1">{children}</main>
      <LandingFooter />
    </div>
  );
}
