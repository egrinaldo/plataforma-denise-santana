# DECISIONS — decisões arquiteturais

Status: **P** = proposta · **A** = aprovada · **R** = rejeitada

| ID | Decisão | Status | Motivo |
|----|---------|--------|--------|
| D-01 | Next.js (App Router, versão estável atual) + TypeScript | A | SSR/SSG para SEO, rotas de API no mesmo projeto, deploy nativo na Vercel |
| D-02 | Tailwind CSS + shadcn/ui (só componentes usados) | A | Baixa manutenção, componentes copiados para o repo, sem dependência pesada |
| D-03 | Supabase: Postgres + Auth + Storage privado com URLs assinadas | P | Um só serviço para banco, login e arquivos; RLS para controle de acesso |
| D-04 | Mercado Pago **Checkout Pro** (redirecionamento) | P | Dados de cartão nunca passam pelo site (menor escopo PCI); Pix e cartão prontos |
| D-05 | Webhook MP: validar `x-signature`, consultar o pagamento na API antes de liberar, tabela de eventos com chave única (idempotência) | P | Prevenção de fraude e de notificações duplicadas |
| D-06 | Liberação só com status `approved` consultado no servidor; `refunded`/`charged_back` revogam acesso | P | Nunca confiar no retorno do navegador |
| D-07 | Conteúdo das Etapas 3–4 em arquivos tipados (`src/content/*.ts`), migrado ao banco depois | P | Permite visualizar páginas antes do banco existir |
| D-08 | ~~Antecipar a fundação do Supabase (schema + auth admin) para o início da Etapa 5; a Etapa 7 fica com área do cliente~~ — rejeitada em 30/11; ordem original mantida. A persistência do admin (Etapa 5) será definida no início daquela etapa | R | Admin e pagamentos precisam de banco; evita retrabalho |
| D-09 | Identidade visual: verde-esmeralda profundo + dourado + creme; Playfair Display + Inter (+ script pontual) | A | Derivada das paletas de referência e das artes já usadas pela Denise |
| D-10 | Imagens: cópias otimizadas (WebP/AVIF) em `public/images/`; originais intocados | A | Exigência do briefing |
| D-11 | Mentorias: pedido com status próprio (`inscrito → confirmado → orientações enviadas`) | P | Fluxo diferente de produto digital |
| D-12 | Next.js 16.4 com `cacheComponents` e `partialPrefetching` (padrão do create-next-app) | A | Configuração recomendada pela versão instalada |
| D-13 | Tokens da marca em `globals.css` (`@theme`): `esmeralda-*`, `salvia-*`, `creme-*`, `dourado-*`; seções escuras com classe `.dark` | A | Um só ponto de verdade para cores; shadcn/ui herda a paleta |
| D-14 | Fontes via `next/font` (auto-hospedadas): Playfair Display, Inter, Great Vibes | A | Sem requisição externa, sem layout shift |
| D-15 | `referencia/` e `mentora/` fora do Git (`.gitignore`); só cópias WebP em `public/images` | A | Preservar originais e manter o repositório leve |
| D-16 | `robots: noindex` até a Etapa 9 | A | Evitar indexação de versão incompleta |
| D-17 | Conteúdo da home em `src/content/home.ts`; seções em `src/components/sections/` | A | Textos editáveis sem mexer no layout; base para o admin (Etapa 5) |
| D-18 | CTAs provisórios: Masterclass → Instagram; produtos → Hotmart, até o checkout próprio (Etapa 6) | A | Não há checkout nem preços confirmados ainda |
| D-19 | Seção de depoimentos renderiza só com depoimentos autorizados; vazia = oculta em produção | A | Regra do briefing: não publicar depoimentos fictícios |
| D-20 | Jornada Acadêmica, Materiais e Lives como páginas independentes com layout próprio (`LandingHeader`/`LandingFooter`); home só com chamadas | A | Solicitação do usuário (correção da Etapa 3) |
| D-21 | Vídeos do YouTube via player leve (miniatura + iframe youtube-nocookie ao clicar) | A | Desempenho e privacidade (sem cookies de terceiros antes da interação) |
| D-22 | Capas dos materiais desenhadas em componentes (CSS) até haver capas oficiais | A | Nitidez em qualquer tela; troca simples por imagem depois |
| D-23 | Repositório público `egrinaldo/plataforma-denise-santana`, branch `main` | A | Autorizado pelo usuário; nenhum segredo versionado |
