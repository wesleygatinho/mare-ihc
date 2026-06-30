// Conteúdo institucional da landing page (sem lorem ipsum).
import {
  Search,
  ShoppingCart,
  BadgeCheck,
  BarChart3,
  Building2,
  Factory,
  Ship,
  Leaf,
} from 'lucide-react'

// Logos fictícios de "empresas que confiam" (apenas nomes + ícone discreto).
export const empresasConfiam = [
  { nome: 'AzulMar', icon: Ship },
  { nome: 'Verdano', icon: Leaf },
  { nome: 'Acme Bebidas', icon: Factory },
  { nome: 'NorteLog', icon: Building2 },
  { nome: 'Costa Viva', icon: Ship },
]

// Bloco "O problema" — duas colunas.
export const problema = {
  pressao: {
    titulo: 'Pressão ESG e regulatória crescente',
    texto:
      'A Política Nacional de Resíduos Sólidos (PNRS) e metas de logística reversa cobram das empresas resultados ambientais comprováveis — não apenas promessas. Investidores e consumidores exigem rastreabilidade.',
    pontos: [
      { valor: 90, sufixo: '%', rotulo: 'dos consumidores cobram postura ambiental das marcas' },
      { valor: 16, sufixo: ' anos', rotulo: 'de logística reversa obrigatória (PNRS, 2010)' },
    ],
  },
  operadores: {
    titulo: 'Operadores de limpeza sem financiamento',
    texto:
      'Cooperativas e institutos que retiram plástico de rios e oceanos têm tecnologia e mão de obra, mas operam no limite por falta de receita previsível. Falta a ponte entre quem precisa compensar e quem remove.',
    pontos: [
      { valor: 11, sufixo: ' mi t', rotulo: 'de plástico entram nos oceanos todo ano' },
      { valor: 80, sufixo: '%', rotulo: 'do lixo marinho vem de rios e zonas costeiras' },
    ],
  },
}

// "Como funciona" — 4 passos.
export const passos = [
  {
    icon: Search,
    titulo: 'Escolha um projeto',
    texto: 'Navegue por operadores verificados de remoção de plástico no Brasil e no mundo.',
  },
  {
    icon: ShoppingCart,
    titulo: 'Compre créditos',
    texto: '1 crédito = 1 kg de plástico retirado de rios e oceanos. Compre o volume que precisar.',
  },
  {
    icon: BadgeCheck,
    titulo: 'Receba o certificado',
    texto: 'Cada compra gera um certificado rastreável, pronto para seus relatórios de ESG.',
  },
  {
    icon: BarChart3,
    titulo: 'Acompanhe o impacto',
    texto: 'Visualize no painel quanto sua empresa já removeu e o avanço da meta anual.',
  },
]

// Métricas de impacto da rede (storytelling).
export const impactoRede = [
  { valor: 460, sufixo: ' t', rotulo: 'plástico removido pela rede', casas: 0 },
  { valor: 6, sufixo: '', rotulo: 'projetos certificados ativos', casas: 0 },
  { valor: 4, sufixo: '', rotulo: 'regiões em 3 países', casas: 0 },
  { valor: 23, sufixo: ' mi', rotulo: 'garrafas PET equivalentes', casas: 0 },
]

// Série para o gráfico de impacto acumulado (toneladas).
export const impactoAcumulado = [
  { mes: 'Jan', t: 120 },
  { mes: 'Fev', t: 168 },
  { mes: 'Mar', t: 240 },
  { mes: 'Abr', t: 298 },
  { mes: 'Mai', t: 372 },
  { mes: 'Jun', t: 460 },
]

// Planos (pricing).
export const planos = [
  {
    nome: 'Starter',
    descricao: 'Para começar a neutralizar o plástico da operação.',
    preco: 'R$ 1.800',
    periodo: '/mês',
    destaque: false,
    recursos: [
      'Até 1.000 kg/mês em créditos',
      'Certificados de remoção',
      'Painel de impacto essencial',
      'Suporte por e-mail',
    ],
    cta: 'Começar agora',
  },
  {
    nome: 'Growth',
    descricao: 'Para empresas com metas de ESG estruturadas.',
    preco: 'R$ 6.500',
    periodo: '/mês',
    destaque: true,
    recursos: [
      'Até 5.000 kg/mês em créditos',
      'Relatórios ESG personalizados',
      'Selo "oceano-positivo" para a marca',
      'Gerente de conta dedicado',
      'Projetos com prioridade de verificação',
    ],
    cta: 'Falar com vendas',
  },
  {
    nome: 'Enterprise',
    descricao: 'Para grandes volumes e compromissos públicos.',
    preco: 'Sob medida',
    periodo: '',
    destaque: false,
    recursos: [
      'Volume ilimitado de créditos',
      'Integração via API',
      'Projetos sob encomenda',
      'Auditoria e due diligence',
      'SLA contratual',
    ],
    cta: 'Falar com vendas',
  },
]

// Depoimentos.
export const depoimentos = [
  {
    texto:
      'A Maré transformou nossa meta de ESG em número auditável. Em seis meses removemos 18 toneladas e finalmente temos dados concretos para o relatório anual.',
    nome: 'Beatriz Lima',
    cargo: 'Gerente de Sustentabilidade, Acme Bebidas',
    iniciais: 'BL',
  },
  {
    texto:
      'O custo por quilo é transparente e os certificados se encaixam direto na nossa prestação de contas. Saiu do campo do marketing e virou indicador financeiro.',
    nome: 'Rafael Antunes',
    cargo: 'Diretor Financeiro, NorteLog',
    iniciais: 'RA',
  },
  {
    texto:
      'Conseguimos mostrar ao conselho exatamente para onde foi cada real investido em remoção. A rastreabilidade por operador faz toda a diferença.',
    nome: 'Camila Souza',
    cargo: 'Head de ESG, Costa Viva',
    iniciais: 'CS',
  },
]

// FAQ.
export const faq = [
  {
    p: 'O que exatamente é um crédito da Maré?',
    r: 'Um crédito equivale a 1 kg de plástico removido de rios e oceanos por um operador parceiro. Ao comprar, você financia diretamente a operação de coleta e recebe um certificado correspondente.',
  },
  {
    p: 'Como sei que a remoção realmente aconteceu?',
    r: 'Trabalhamos com operadores verificados, que reportam volumes por lote de coleta. Projetos com selo "Verificado" passam por checagem documental, e cada certificado é rastreável até o operador e a região.',
  },
  {
    p: 'Esses certificados servem para meu relatório de ESG?',
    r: 'Sim. Cada certificado traz dados da empresa, projeto, operador, volume e valor investido — formatados para anexar a relatórios de sustentabilidade e prestação de contas interna.',
  },
  {
    p: 'Preciso de um contrato anual para usar?',
    r: 'Não. Você pode começar comprando créditos avulsos de qualquer projeto no marketplace. Os planos mensais existem para empresas que querem previsibilidade, relatórios e selo de marca.',
  },
  {
    p: 'A Maré é uma certificadora ambiental oficial?',
    r: 'Este é um produto acadêmico de demonstração. A proposta de valor e o fluxo são reais, mas os dados, valores e operadores são fictícios para fins de portfólio.',
  },
]

// Colunas do footer.
export const footerLinks = [
  {
    titulo: 'Produto',
    links: ['Como funciona', 'Marketplace', 'Planos', 'Impacto'],
  },
  {
    titulo: 'Empresa',
    links: ['Sobre a Maré', 'Operadores parceiros', 'Carreiras', 'Imprensa'],
  },
  {
    titulo: 'Recursos',
    links: ['Central de ajuda', 'Relatórios', 'API para desenvolvedores', 'Status'],
  },
  {
    titulo: 'Legal',
    links: ['Termos de uso', 'Privacidade', 'Cookies', 'Conformidade PNRS'],
  },
]
