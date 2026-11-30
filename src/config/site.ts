export const siteConfig = {
  name: "Prof.ª Dr.ª Denise Santana",
  description:
    "Mentorias acadêmicas e materiais para estudantes e profissionais da saúde.",
  // Domínio definitivo: pendência (ver PROJECT_STATUS.md)
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  nav: [
    { href: "/#sobre", label: "Sobre" },
    { href: "/#servicos", label: "Especialidades" },
    { href: "/#mentorias", label: "Mentorias" },
    { href: "/#materiais", label: "Materiais" },
    { href: "/#contato", label: "Contato" },
  ],
  social: {
    youtube: "https://youtube.com/@prof.denise_santana",
    instagram: "https://www.instagram.com/prof.denise_santana",
    tiktok: "https://www.tiktok.com/@prof.denise_santana",
  },
} as const;
