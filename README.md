# 🌊 Maré

**Landing institucional + marketplace B2B de créditos de remoção de plástico oceânico.**
Empresas compram créditos (1 crédito = 1 kg de plástico removido de rios e oceanos), financiando operadores certificados, e recebem dashboard de impacto, selo de certificação e relatórios prontos para ESG.

> MVP de apresentação (pitch acadêmico — IHC/UFMA). Sem back-end ou banco de dados — os dados são mockados e o estado persiste no `localStorage` do navegador.

## Stack

- React 18 + Vite
- React Router (code-splitting por rota com `React.lazy`)
- Tailwind CSS (design system: paleta oceânica, Space Grotesk + Inter)
- Framer Motion (animações, reveals no scroll, contadores)
- Recharts (gráficos)
- lucide-react (ícones)
- Estado global via React Context + persistência em `localStorage`; toasts via Context

## Como rodar

```bash
npm install
npm run dev
```

Abra o endereço exibido no terminal (geralmente `http://localhost:5173`).

A landing institucional abre em `/`. Os CTAs levam ao login em `/app/login`; qualquer e-mail/senha leva ao app (autenticação apenas visual).

## Build de produção

```bash
npm run build      # gera a pasta dist/
npm run preview    # serve o build localmente
```

## Deploy (Vercel)

O projeto é uma SPA estática. O arquivo `vercel.json` já faz o rewrite de todas as rotas para `index.html`.

1. Importe o repositório na Vercel (framework detectado: **Vite**).
2. Build command: `npm run build` · Output: `dist`.
3. Deploy. A URL pública serve para o pitch e para importar o design no Figma (plugin **html.to.design**).

## Rotas

| Rota | Tela |
|------|------|
| `/` | **Landing page** institucional (12 seções) |
| `/app/login` | Login / Cadastro |
| `/app/dashboard` | Dashboard de impacto (KPIs animados, anel de meta, gráfico) |
| `/app/marketplace` | Marketplace de projetos (busca, filtro e ordenação) |
| `/app/projeto/:id` | Detalhe do projeto + checkout (painel sticky, abas) |
| `/app/certificados` | Certificados e relatórios (prévia + PDF via impressão) |
| `/app/conta` | Conta da empresa |
| `*` | Página 404 temática |

As rotas antigas sem prefixo (`/dashboard`, `/marketplace`, …) redirecionam para `/app/*`.

## A landing (`/`)

Navbar glass · Hero com ondas animadas e contador · prova social · o problema (PNRS × operadores) · como funciona (4 passos) · impacto (contadores + gráfico) · prévia do marketplace · planos · depoimentos · FAQ (accordion) · CTA final · footer completo com newsletter.

## Estrutura

```
src/
  App.jsx                # rotas (landing / + app /app/*), lazy + Suspense
  main.jsx               # entrada + providers (Store, Toast)
  index.css              # Tailwind + utilitários (glass, impressão, foco, reduced-motion)
  context/
    StoreContext.jsx     # carrinho, compras, impacto (localStorage)
    ToastContext.jsx     # notificações globais
  data/                  # projetos, empresa, kpis, landing (conteúdo institucional)
  components/
    Button, Container, SectionHeading, Counter, WaveDivider, ProgressRing,
    Header, KpiCard, ProjetoCard, Badge, Stepper, Wave, CertificadoModal, Carregando
    landing/             # seções da landing page
  pages/                 # Landing, Login, Dashboard, Marketplace, DetalheProjeto,
                         # Certificados, Conta, NaoEncontrado
  utils/formato.js       # formatação pt-BR (moeda, kg, datas)
```

## Design system

Paleta: Abissal `#0a2540` · Oceano `#0077be` · Turquesa `#00b4d8` · Água `#90e0ef` · Espuma `#f6fbfe` · Sucesso `#2a9d8f` · Alerta `#e76f51`.
Tipografia: **Space Grotesk** (títulos) + **Inter** (corpo). Tokens em `tailwind.config.js`.
