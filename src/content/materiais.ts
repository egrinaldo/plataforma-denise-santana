// Página /materiais — fonte: páginas da Hotmart (autoria confirmada).
// PENDENTE: preços, carga horária, capas oficiais.
// Até a Etapa 6 (checkout próprio) a compra é feita na Hotmart.

export const categorias = ["Escrita científica", "Enfermagem pediátrica"] as const;
export type Categoria = (typeof categorias)[number];

export type Produto = {
  slug: string;
  tipo: "Curso em vídeo" | "E-book";
  categoria: Categoria;
  titulo: string;
  resumo: string;
  descricao: string;
  conteudo: string[];
  publico: string;
  href: string;
  destaques: string[];
  video?: Video;
};

export type Video = { id: string; titulo: string };

// Vídeos do canal @prof.denise_santana (titularidade conferida via oEmbed do YouTube).
export const videos: Video[] = [
  { id: "oXEhQQcyjaY", titulo: "Curso como elaborar artigo científico" },
];

export const produtos: Produto[] = [
  {
    slug: "como-elaborar-artigo-cientifico",
    tipo: "Curso em vídeo",
    categoria: "Escrita científica",
    titulo: "Como elaborar artigo científico",
    resumo: "Da escrita científica às referências, com dicas práticas para cada parte do artigo.",
    descricao:
      "Aprofunde a produção de artigos acadêmicos: técnicas de pesquisa, organização das ideias, formatação e estruturação, além de dicas para escolher as palavras e escrever com impacto.",
    conteudo: [
      "Princípios da escrita científica",
      "Como estruturar a introdução",
      "O percurso metodológico",
      "Apresentação de resultados e discussão",
      "Construção das considerações finais",
      "Organização das referências",
    ],
    publico: "Estudantes e profissionais que querem desenvolver a escrita científica.",
    href: "https://hotmart.com/pt-br/marketplace/produtos/como-elaborar-artigo-cientifico/T90096807T",
    destaques: ["Videoaulas", "6 tópicos", "Assista onde quiser"],
    video: { id: "oXEhQQcyjaY", titulo: "Curso como elaborar artigo científico" },
  },
  {
    slug: "guia-pratico-puncao-venosa-em-criancas",
    tipo: "E-book",
    categoria: "Enfermagem pediátrica",
    titulo: "Guia prático: Punção venosa em crianças",
    resumo: "Passo a passo, dicas e orientações para a punção venosa pediátrica.",
    descricao:
      "Guia com passo a passo, dicas e orientações para realizar a punção venosa em crianças, com técnicas atualizadas que favorecem um procedimento seguro e mais confortável para o paciente pediátrico.",
    conteudo: [
      "Passo a passo do procedimento",
      "Dicas e orientações práticas",
      "Técnicas atualizadas",
      "Segurança e conforto da criança",
    ],
    publico: "Profissionais e estudantes de saúde que realizam punção venosa em crianças.",
    href: "https://hotmart.com/pt-br/marketplace/produtos/guia-pratico-puncao-venosa-em-criancas/F92790375C",
    destaques: ["E-book", "Passo a passo", "Leitura rápida"],
  },
];
