import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Credenciais } from "@/components/sections/credenciais";
import { Depoimentos } from "@/components/sections/depoimentos";
import { Hero } from "@/components/sections/hero";
import { MentoriaDestaque } from "@/components/sections/mentoria-destaque";
import { ProdutosDestaque } from "@/components/sections/produtos-destaque";
import { Redes } from "@/components/sections/redes";
import { Servicos } from "@/components/sections/servicos";
import { Sobre } from "@/components/sections/sobre";
import { siteConfig } from "@/config/site";

// Dados estruturados apenas com informações verificadas.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Denise Santana",
  honorificPrefix: "Prof.ª Dr.ª",
  jobTitle: "Professora de Enfermagem",
  worksFor: { "@type": "CollegeOrUniversity", name: "Universidade do Estado da Bahia (UNEB)" },
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "Universidade Federal da Bahia (UFBA)" },
    { "@type": "CollegeOrUniversity", name: "Universidade Federal de Santa Catarina (UFSC)" },
  ],
  knowsAbout: ["Enfermagem", "Saúde da criança", "Neonatologia", "Pesquisa científica"],
  url: siteConfig.url,
  sameAs: Object.values(siteConfig.social),
};

export default function Home() {
  return (
    <>
    <SiteHeader />
    <main className="flex-1">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <Credenciais />
      <Sobre />
      <Servicos />
      <MentoriaDestaque />
      <ProdutosDestaque />
      <Depoimentos />
      <Redes />
    </main>
    <SiteFooter />
    </>
  );
}
