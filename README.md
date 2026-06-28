# 🌊 Maré

**Marketplace B2B de créditos de remoção de plástico oceânico.**
Empresas compram créditos (1 crédito = 1 kg de plástico removido de rios e oceanos), financiando operadores certificados, e recebem dashboard de impacto, selo de certificação e relatórios prontos para ESG.

> MVP de apresentação (pitch acadêmico). Sem back-end ou banco de dados — os dados são mockados e o estado persiste no `localStorage` do navegador.

## Stack

- React 18 + Vite
- React Router
- Tailwind CSS
- Recharts (gráficos)
- lucide-react (ícones)
- Estado global via React Context + persistência em `localStorage`

## Como rodar

```bash
npm install
npm run dev
```

Abra o endereço exibido no terminal (geralmente `http://localhost:5173`).

Qualquer e-mail/senha na tela de login leva ao dashboard (autenticação apenas visual).

## Build de produção

```bash
npm run build      # gera a pasta dist/
npm run preview    # serve o build localmente
```

## Telas

| Rota | Tela |
|------|------|
| `/` | Login / Cadastro |
| `/dashboard` | Dashboard de impacto (KPIs + gráfico + compras recentes) |
| `/marketplace` | Marketplace de projetos (busca, filtro e ordenação) |
| `/projeto/:id` | Detalhe do projeto + checkout |
| `/certificados` | Certificados e relatórios de impacto |
| `/conta` | Conta da empresa |

## Deploy na Vercel

1. Suba o código para um repositório no GitHub.
2. Importe o repositório na [Vercel](https://vercel.com) — o framework Vite é detectado automaticamente.
3. Build command: `npm run build` · Output directory: `dist`.
4. O arquivo `vercel.json` já configura o rewrite de SPA para o React Router.

## Estrutura

```
src/
  App.jsx                # rotas
  main.jsx               # entrada + providers
  index.css              # Tailwind + componentes utilitários
  context/StoreContext   # carrinho, compras, impacto (localStorage)
  data/                  # projetos, empresa, kpis (mock)
  components/            # Header, KpiCard, ProjetoCard, Badge, Stepper, Wave
  pages/                 # Login, Dashboard, Marketplace, DetalheProjeto, Certificados, Conta
  utils/formato.js       # formatação pt-BR (moeda, kg, datas)
```
