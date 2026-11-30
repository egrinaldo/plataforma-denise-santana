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
  { valor: "NUPEIS", rotulo: "vice-líder do grupo de pesquisa na UNEB" },
];

export const sobre = {
  titulo: "Quem é a Prof.ª Dr.ª Denise Santana",
  paragrafos: [
    "Enfermeira, professora e pesquisadora, Denise Santana dedica sua carreira à formação de estudantes de graduação e pós-graduação na área da saúde.",
    "Na UNEB, atua no ensino de Enfermagem na atenção à criança e ao adolescente hospitalizado e é vice-líder do grupo de pesquisa NUPEIS. É autora de livros na área da saúde e mentora de estudantes que desejam ingressar e se destacar no mestrado.",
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
    titulo: "Professora de Enfermagem e vice-líder do NUPEIS",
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

// Somente depoimentos com autorização por escrito. PENDENTE: nenhum recebido.
export const depoimentos: { nome: string; contexto: string; texto: string }[] = [];
