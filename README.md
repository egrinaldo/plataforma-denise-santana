# Plataforma Prof.ª Dr.ª Denise Santana

Site de mentorias e infoprodutos — Next.js 16, TypeScript, Tailwind CSS 4, shadcn/ui.
Integrações futuras: Mercado Pago (Etapa 6), Supabase (Etapa 7), Vercel (Etapa 9).

Repositório: https://github.com/egrinaldo/plataforma-denise-santana (público)

Andamento: `PROJECT_STATUS.md` · Decisões: `DECISIONS.md`

## Requisitos (Windows)
- Node.js 20.9 ou superior (recomendado: LTS atual) — https://nodejs.org
- Git — https://git-scm.com

## Executar localmente
```powershell
cd C:\Users\egrin\Documents\codigo\enfermagem
npm install          # primeira vez
copy .env.example .env.local   # primeira vez
npm run dev
```
Abra **http://localhost:3000**. Para parar: `Ctrl + C` no terminal.

## Comandos
| Comando | Função |
|---|---|
| `npm run dev` | Servidor de desenvolvimento (localhost:3000) |
| `npm run build` | Build de produção |
| `npm run start` | Executa o build de produção |
| `npm run lint` | ESLint |
| `npm run typecheck` | Verificação de tipos |

## Estrutura
```
src/app/              rotas (App Router)
src/components/ui/    componentes shadcn/ui
src/components/layout cabeçalho, rodapé
src/components/sections seções das páginas
src/config/site.ts    nome, URLs, redes sociais
src/content/          textos e catálogo (somente dados confirmados)
src/lib/ src/hooks/ src/types/
public/images/        cópias otimizadas (WebP) das fotos
referencia/ mentora/  materiais ORIGINAIS — não editar (fora do Git)
```

## Segurança
- Segredos apenas em `.env.local` (ignorado pelo Git). Modelo em `.env.example`.
- Nunca usar `NEXT_PUBLIC_` em chaves privadas.
