// Conteúdo da página inicial.
// Regra: somente informações verificadas (fontes em PROJECT_STATUS.md, seção 2).
// Itens marcados com PENDENTE aguardam confirmação da Denise.

export const hero = {
  eyebrow: "Enfermeira · Professora · Pesquisadora",
  title: "Sua jornada acadêmica, com método e propósito.",
  subtitle:
    "Mentoria e materiais para estudantes e profissionais da saúde que querem chegar ao mestrado e escrever ciência com segurança.",
  signature: "Planeje hoje, conquiste amanhã",
};

// Fonte: descrição do canal do YouTube + material institucional da UNEB.
export const credenciais = [
  { valor: "+13 anos", rotulo: "de experiência no ensino superior" },
  { valor: "Pós-doutorado", rotulo: "em Enfermagem pela UFSC" },
  { valor: "Doutorado", rotulo: "em Enfermagem pela UFBA, com estágio na UTAD (Portugal)" },
  { valor: "NUPEIS", rotulo: "líder do grupo de pesquisa na UNEB" },
];

export const sobre = {
  titulo: "Quem é a Prof.ª Dr.ª Denise Santana",
  paragrafos: [
    "Enfermeira, professora e pesquisadora, Denise Santana dedica sua carreira à formação de estudantes de graduação e pós-graduação na área da saúde.",
    "Na UNEB, atua no ensino de Enfermagem na atenção à criança e ao adolescente hospitalizado e lidera o grupo de pesquisa NUPEIS. É autora de livros na área da saúde e mentora de estudantes que desejam ingressar e se destacar na pós-graduação.",
  ],
  areasPesquisa: ["Saúde da criança", "Neonatologia", "Vulnerabilidade infantil"],
};

// Sem anos: datas não confirmadas (PENDENTE).
export const trajetoria = [
  {
    titulo: "Especialização em Neonatologia",
    instituicao: "Residência multiprofissional · UNEB",
  },
  { titulo: "Mestrado em Enfermagem", instituicao: "UFBA" },
  {
    titulo: "Doutorado em Enfermagem",
    instituicao: "UFBA · estágio doutoral na UTAD, Portugal",
  },
  { titulo: "Pós-doutorado em Enfermagem", instituicao: "UFSC" },
  {
    titulo: "Professora de Enfermagem e líder do NUPEIS",
    instituicao: "Universidade do Estado da Bahia · UNEB",
  },
];

export const servicos = [
  {
    icone: "graduation",
    titulo: "Mentoria para o mestrado",
    descricao:
      "Orientação para definir o propósito acadêmico, estruturar o projeto de pesquisa e se preparar para o processo seletivo.",
  },
  {
    icone: "users",
    titulo: "Consultoria acadêmica",
    descricao:
      "Apoio a estudantes e profissionais em etapas da vida acadêmica e da pesquisa científica.",
  },
  {
    icone: "pen",
    titulo: "Escrita científica",
    descricao:
      "Conteúdo prático para planejar, escrever e organizar artigos científicos.",
  },
  {
    icone: "baby",
    titulo: "Enfermagem pediátrica",
    descricao:
      "Materiais de apoio à prática com crianças, baseados na experiência em saúde da criança e neonatologia.",
  },
] as const;

// Fonte: artes de divulgação da Masterclass.
// PENDENTE: ano da data (artes divergem: "04/12/27" e "04/12"), valor e link de inscrição.
export const masterclass = {
  selo: "Masterclass",
  titulo: "Jornada Acadêmica rumo ao Mestrado 2027",
  chamada: "Planeje hoje, conquiste amanhã!",
  descricao:
    "Estratégias, organização e mentalidade para transformar seu sonho em realidade.",
  detalhes: [
    { icone: "calendar", rotulo: "Data", valor: "04 de dezembro" },
    { icone: "clock", rotulo: "Horário", valor: "19h às 21h" },
    { icone: "video", rotulo: "Formato", valor: "Remoto · Google Meet" },
  ],
  pilares: [
    { icone: "target", texto: "Defina seu propósito acadêmico" },
    { icone: "trend", texto: "Estruture seu plano de pesquisa" },
    {
      icone: "trophy",
      texto: "Prepare-se com confiança e destaque-se no processo seletivo",
    },
  ],
  cta: "Fazer minha inscrição",
  // Inscrição atual é feita pelo "link na bio" do Instagram.
  ctaHref: "https://www.instagram.com/prof.denise_santana",
};

// Fonte: páginas da Hotmart (autoria confirmada). PENDENTE: preços.
// Até a Etapa 6 (checkout próprio) o botão leva à página atual de venda.
export const produtos = [
  {
    slug: "como-elaborar-artigo-cientifico",
    tipo: "Curso em vídeo",
    titulo: "Como elaborar artigo científico",
    descricao:
      "Da escrita científica às referências: técnicas de pesquisa, organização das ideias, formatação e estrutura do artigo.",
    topicos: [
      "Princípios da escrita científica",
      "Introdução e percurso metodológico",
      "Resultados, discussão e considerações finais",
    ],
    href: "https://hotmart.com/pt-br/marketplace/produtos/como-elaborar-artigo-cientifico/T90096807T",
  },
  {
    slug: "guia-pratico-puncao-venosa-em-criancas",
    tipo: "E-book",
    titulo: "Guia prático: Punção venosa em crianças",
    descricao:
      "Passo a passo, dicas e orientações para realizar a punção venosa em crianças com segurança e conforto.",
    topicos: [
      "Para profissionais e estudantes de saúde",
      "Técnicas atualizadas",
      "Foco em segurança do paciente pediátrico",
    ],
    href: "https://hotmart.com/pt-br/marketplace/produtos/guia-pratico-puncao-venosa-em-criancas/F92790375C",
  },
];

// Somente depoimentos com autorização por escrito. PENDENTE: nenhum recebido.
export const depoimentos: { nome: string; contexto: string; texto: string }[] = [];

export const lives = {
  titulo: "Ciclo de lives: Jornada rumo ao Mestrado 2027",
  descricao:
    "Encontros ao vivo, das 21h às 22h, no YouTube e no Instagram. Acompanhe e tire suas dúvidas sobre a vida acadêmica.",
};
