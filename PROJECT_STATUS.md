# PROJECT_STATUS — Plataforma Prof.ª Dr.ª Denise Santana

**Etapa atual:** 3 — Identidade visual e página inicial ✅ concluída, com correção solicitada aplicada (aguardando validação e autorização para a Etapa 4)
**Etapa 2:** ✅ concluída
**Etapa 1:** ✅ concluída e aprovada (paleta/tipografia aprovadas; D-08 rejeitada — ordem original das etapas mantida)
**Última atualização:** 30/11/2026

## 1. Diagnóstico do diretório (inspecionado, nada alterado)
- Sem código, sem Git, sem package.json. Apenas:
  - `referencia/` — 5 imagens (2 paletas verdes, 2 landing pages escuras, 1 currículo-infográfico).
  - `mentora/` — 4 imagens + 1 vídeo:
    - `09.52.55 (1).jpeg` (1080×1400) — arte "Black Friday / Masterclass Jornada Acadêmica" (verde, dourado, creme). Foto de corpo inteiro embutida na arte.
    - `09.52.55 (2).jpeg` (738×1600) — print de celular da arte da Masterclass (bege/dourado).
    - `09.52.55.jpeg` (1080×1350) — arte "Ciclo de Lives" (roxo/dourado), selfie com marca d'água TikTok.
    - `10.21.04.jpeg` (1280×1073) — foto profissional de jaleco, recortada em círculo sobre print do YouTube (textos da interface ao fundo).
    - `.mp4` (478×850, 91 s) — vídeo selfie do TikTok com marca d'água.
- **Não há fotografia original em alta resolução, sem texto sobreposto.** Todas as imagens são artes ou prints.

## 2. Fatos verificados (fontes públicas)
- YouTube @prof.denise_santana: +13 anos no ensino superior; pós-doutorado em Enfermagem (UFSC); doutorado em Enfermagem (UFBA) com estágio doutoral na UTAD (Portugal); mestrado em Enfermagem (UFBA); especialização em Neonatologia (residência multiprofissional UNEB); autora de livros na área da saúde; pesquisa em saúde da criança, neonatologia e vulnerabilidade infantil; vice-líder do grupo NUPEIS (UNEB) — corrigido pelo usuário em 30/11; o YouTube diz "líder".
- Material da UNEB (Saber Aberto) identifica "Profª Drª Denise Santana Silva dos Santos" no Laboratório de Enfermagem, componente Enfermagem na Atenção à Criança e ao Adolescente Hospitalizado.
- Hotmart (ambos com autoria "Profª Drª Denise Santana" — titularidade confirmada):
  - "Como elaborar artigo científico" — curso em vídeo; página fala em 4 videoaulas e lista 6 tópicos; preço não exibido.
  - "Guia prático: Punção venosa em crianças" — e-book; 1 avaliação (5,0); preço não exibido; categoria na Hotmart incoerente ("Psicologia").
- Masterclass "Jornada Acadêmica rumo ao Mestrado 2027": remoto (Google Meet), 19h–21h, facilitadora Denise. Ciclo de Lives no YouTube/Instagram, 21h–22h.

## 3. Pendências (informações a fornecer — nada será inventado)
1. Fotografias originais em alta resolução (ideal ≥ 2000 px, sem texto): retrato de busto, meio corpo, corpo inteiro, em contexto (aula/pesquisa). A foto de jaleco é a melhor disponível, mas está recortada e sobre print.
2. Data da Masterclass: uma arte diz "04/12/27", outra "04/12". Confirmar (provável 04/12/2026).
3. Preços, formato, carga horária, bônus e conteúdo de: Masterclass, mentorias (individual/grupo?), curso de artigo, e-book de punção venosa.
4. Confirmar redação dos títulos: o briefing diz "Pós-Doutora (UFSC/UFBA)", o YouTube diz pós-doc UFSC e doutorado UFBA. Confirmar também "Professora Adjunta" (não localizado publicamente).
5. Padronizar assinatura: as artes usam "Prof. Dr.", "Prof. Dra." e "Profª Drª". Proposta: **Prof.ª Dr.ª Denise Santana**.
6. Instagram e TikTok não puderam ser lidos (bloqueio de acesso automatizado): enviar bio, link da bio e prints relevantes.
7. Depoimentos reais com autorização por escrito (nome, foto opcional, texto).
8. Livros publicados (títulos, editoras, links) — citados no YouTube sem detalhe.
9. Logomarca "Mater…" bordada no jaleco: é marca/empresa da Denise? Deve aparecer no site?
10. Dados do titular comercial (CPF/CNPJ, razão social, e-mail de contato, WhatsApp) para checkout, termos e LGPD.
11. Domínio desejado (ex.: profdenisesantana.com.br) e conta Mercado Pago da Denise.
12. Destino dos produtos na Hotmart: manter em paralelo, migrar alunos atuais ou encerrar?

## 4. Riscos
- **Prazo:** a Masterclass (04/12) acontece antes de o site existir — manter "link na bio"/Hotmart para essa turma.
- **Fotos:** sem originais, o visual fica limitado; a Etapa 3 pode começar com placeholders marcados.
- **Vercel Hobby** é restrito a uso pessoal não comercial → produção exige plano Pro (custo mensal).
- **Supabase Free** pausa após 7 dias de baixa atividade e não tem backups → recomenda-se Pro em produção, ou mitigação.
- **Ordem das etapas:** Admin (5) e Mercado Pago (6) dependem de banco, que só entra na Etapa 7. D-08 rejeitada: a forma de persistência do admin será decidida no início da Etapa 5.
- Entrega de conteúdo em vídeo exige hospedagem privada (custo/banda) — definir se vídeos ficam no Supabase Storage, YouTube não listado (não protegido) ou serviço dedicado.
- LGPD: dados de clientes, consentimentos e política de privacidade com responsável identificado.

## 5. Planejamento das etapas
| # | Etapa | Entregas | Depende de | Complexidade |
|---|-------|----------|-----------|--------------|
| 1 | Diagnóstico | Este documento | — | ✅ |
| 2 | Ambiente | Next.js + TS + Tailwind + shadcn/ui, Git, estrutura de pastas, lint, tokens de design, imagens otimizadas copiadas, servidor em localhost:3000 | Node LTS e Git no Windows | Baixa |
| 3 | Identidade + Home | Design system, header/footer, home completa, SEO base, responsivo | Etapa 2; fotos (ou placeholders) | Média |
| 4 | Mentorias e Infoprodutos | Página de mentorias + Jornada Mestrado 2027, catálogo, página de produto, contato, páginas legais (rascunho) | Conteúdos/preços | Média |
| 5 | Administrativo | Login admin, CRUD de produtos/mentorias, pedidos, clientes, inscrições | Banco (ver D-08) | Alta |
| 6 | Mercado Pago | Checkout Pro (sandbox), pedidos, webhook assinado, idempotência, status, cancelamento/reembolso | Etapa 5; conta MP | Alta |
| 7 | Supabase + Área do cliente | Cadastro/login, histórico, acesso a produtos via URL assinada, RLS | Etapa 6 | Alta |
| 8 | Testes e segurança | Testes de fluxo, headers de segurança, rate limit, Lighthouse, acessibilidade, LGPD | 1–7 | Média |
| 9 | Publicação | Vercel, domínio, variáveis de ambiente, MP produção, monitoramento | Plano Vercel; domínio | Baixa/Média |

**URL local:** ainda não disponível (sem implementação visual nesta etapa).

## Etapa 2 — registro
- Next.js 16.4.6, React 19.3, TypeScript, Tailwind CSS 4.3, shadcn/ui (base-nova), ESLint.
- Tokens da paleta aprovada, fontes Playfair Display / Inter / Great Vibes, metadados pt-BR com `noindex`.
- Estrutura: `src/{app,components/{ui,layout,sections},config,content,hooks,lib,types}`, `public/images/{mentora,produtos}`.
- Imagens otimizadas (WebP): `denise-jaleco-circular` (provisória, topo do cabelo cortado), `denise-vestido-verde` (recorte limpo da arte da Masterclass), `arte-masterclass-mestrado-2027`.
- Página `/` provisória de verificação (paleta, tipografia, botões, imagens).
- Testes executados (ambiente Linux de validação): `typecheck` ✅, `lint` ✅, `build` ✅ (rotas estáticas geradas sem erro).
- Windows (Node v26.13.1): `npm install` ✅ (0 vulnerabilidades), `npm run dev` ✅ em http://localhost:3000. Verificado no navegador: desktop e mobile (375 px) renderizam corretamente, 0 erros no console.
- Pendente: primeiro commit do Git (falta configurar nome/e-mail do Git). Aviso inofensivo: ESLint 9 marcado como "não suportado" pelo npm; avaliar atualização na Etapa 8.

## Etapa 3 — registro
- Home completa: cabeçalho fixo com menu móvel, hero (foto em arco + assinatura), faixa de credenciais, Sobre + linha do tempo da trajetória, especialidades (4), Masterclass Mestrado 2027 em destaque, infoprodutos (2), depoimentos (oculta sem conteúdo autorizado), lives/redes/contato, rodapé.
- Conteúdo centralizado em `src/content/home.ts`, só com fatos verificados; itens marcados `PENDENTE` no código.
- SEO: metadados pt-BR, Open Graph, JSON-LD (Person) com dados verificados; `noindex` mantido. Acessibilidade: link "pular para o conteúdo", aria-labels, foco visível.
- CTAs provisórios: Masterclass → Instagram (link na bio); produtos → páginas atuais da Hotmart (até a Etapa 6).
- Testes (ambiente de validação): `typecheck` ✅, `lint` ✅, `build` ✅.
- Verificação em http://localhost:3000 (Windows): desktop e mobile (375 px) ✅, menu móvel e âncoras ✅, imagens carregadas ✅, sem rolagem horizontal ✅, sem erros novos no console.
- Correções após revisão visual: menu completo só a partir de 1024 px (evita quebra do nome); botões dos produtos alinhados.
- Pendências desta etapa: fotos originais (a foto de jaleco segue provisória); ano da Masterclass; preços; depoimentos autorizados; e-mail/WhatsApp de contato (hoje o contato é pelo Instagram).

### Correção da Etapa 3 (solicitada pelo usuário)
- Jornada Acadêmica, Materiais e Ciclo de lives viraram páginas independentes, cada uma com layout próprio (cabeçalho/rodapé próprios):
  - `/jornada-academica` — visual claro inspirado na arte oficial (creme, verde, dourado): hero com selo, pilares, para quem é, facilitadora, CTA final.
  - `/materiais` — catálogo com filtro por categoria, conteúdo completo de cada produto, compra pela Hotmart.
  - `/lives` — visual escuro "ao vivo": horário, onde assistir (YouTube/Instagram), como participar, ponte para a Masterclass.
- Home passou a ter só chamadas curtas para essas páginas; menu principal atualizado.
- Conteúdo separado em `src/content/jornada.ts`, `materiais.ts`, `lives.ts`.
- Testes: typecheck ✅, lint ✅, build ✅ (5 rotas estáticas). Verificação em localhost:3000: desktop e mobile ✅, filtro do catálogo ✅, sem rolagem horizontal ✅.
- Observação: a página de materiais antecipa parte da Etapa 4 (catálogo/categorias). Continuam para a Etapa 4: páginas individuais de produto, compra própria, contato e páginas legais.
- Pendências novas: datas e temas das lives.

### Correção da Etapa 3 — página /materiais modernizada (solicitada pelo usuário)
- Hero escuro com vídeo em destaque ("Assista grátis": Curso como elaborar artigo científico — vídeo do canal @prof.denise_santana, titularidade conferida via oEmbed).
- Capas desenhadas em código: pôster do curso com foto da Denise e capa 3D do e-book (`src/components/materiais/capas.tsx`).
- Cartões com botão "Assistir apresentação" (troca a capa pelo vídeo), filtro fixo no topo e rolável no celular, seção "Conteúdos em vídeo" e ponte para a Masterclass.
- Player leve (`youtube-player.tsx`): carrega o YouTube (domínio youtube-nocookie) só após o clique — desempenho e LGPD.
- `next.config.ts`: liberadas miniaturas de `i.ytimg.com`.
- Testes: typecheck ✅, lint ✅, build ✅; localhost: vídeo abre ao clicar ✅, filtro ✅, mobile sem rolagem horizontal ✅.
- Pendências novas: arquivo do logotipo (monograma "D" visto na miniatura do vídeo); capas oficiais (se existirem); outros vídeos a destacar; vídeo de apresentação do e-book.

## Publicação (autorizada pelo usuário em 30/11, antecipando parte da Etapa 9)
- Repositório público criado: https://github.com/egrinaldo/plataforma-denise-santana (vazio; primeiro envio feito pelo Windows do usuário).
- Conferido antes do envio: `.env.local`, `referencia/`, `mentora/`, `node_modules`, `.next` fora do Git.
- Vercel: projeto `plataforma-denise-santana` (plano Hobby) publicado em https://plataforma-denise-santana.vercel.app — deploy automático a cada push no `main`. Atenção: Hobby é só para uso não comercial; vendas exigem plano Pro.

### Correção da home no celular (solicitada pelo usuário)
- Marca d'água "DENISE SANTANA" dimensionada para caber na tela (oculta no celular).
- Celular: a foto passou a ser o fundo do topo do hero, com o texto sobre ela (antes ficava abaixo do texto, fora da primeira tela).
- Tablet: cartão com o nome não ultrapassa mais a borda.
- Botões da Jornada com brilho dourado pulsante (`.btn-neon`, respeita "reduzir movimento") e texto corrigido para "Conhecer a Jornada Acadêmica" (hero, destaque da mentoria e cabeçalho).
- Testes: lint ✅, typecheck ✅, build ✅; capturas em 375, 820 e 1280 px ✅.

### Logotipo e divulgação (solicitado pelo usuário)
- Logotipo criado (arco + monograma "DS" em Playfair Display, verde/dourado/creme): `public/logo/logo-simbolo.svg`, `logo-horizontal.svg` (fundo claro), `logo-horizontal-claro.svg` (fundo escuro).
- Ícone do site trocado (antes: Next.js): `src/app/icon.svg`, `favicon.ico` (16/32/48), `apple-icon.png` (180). Símbolo aplicado nos cabeçalhos e rodapés.
- `devIndicators: false`: removido o ícone "N" do Next.js no ambiente local.
- Peças de divulgação (quadro de design no Claude): post do feed 1080×1350, Story/Status 1080×1920, imagem para WhatsApp 1080×1080.
- Pendência: a Denise já usa um logotipo próprio (monograma "D", visto na miniatura do vídeo). Se ela preferir o original, enviar o arquivo para substituir.

### Jornada Acadêmica — efeitos neon (solicitado pelo usuário)
- Selo "Masterclass": neon sutil dourado + verde (`.neon-misto`).
- Botões "Fazer minha inscrição": neon dourado com brilho/glitter (`.btn-glitter`).
- Selo "O mestrado começa com uma decisão!": anel de neon dourado (`.neon-anel-dourado`).
- Cartão "facilitadora": neon verde (`.neon-verde`).
- Cores só da paleta (dourado-400/500/700, esmeralda-600, sálvia-300/500); efeitos param com "reduzir movimento".

### Inscrição da Masterclass
- Botões "Fazer minha inscrição" e "Inscrever-me" levam ao Google Forms (link fornecido pelo usuário em 30/11).

### Correção de informação
- NUPEIS: a Denise é **vice-líder** (informado pelo usuário). Atualizado na home (credenciais, Sobre, trajetória) e na Jornada (facilitadora). Texto da mentoria: "no mestrado".
