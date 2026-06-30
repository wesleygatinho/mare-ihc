// Projetos do marketplace — dados mockados.
// 1 crédito = 1 kg de plástico removido de rios e oceanos.

export const projetos = [
  {
    id: 'p1',
    nome: 'Despoluição da Baía de Guanabara',
    local: 'Rio de Janeiro, BR',
    operador: 'Instituto Mar Limpo',
    descricao:
      'Coleta de resíduos plásticos flutuantes na Baía de Guanabara com barreiras ecológicas e barcos coletores. A operação atua em pontos críticos próximos à foz dos rios que deságuam na baía, priorizando microplásticos e embalagens descartáveis.',
    precoPorCredito: 18,
    verificado: true,
    metaKg: 50000,
    removidoKg: 32400,
    cor: '#0077be',
    imagem:
      'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80&auto=format&fit=crop',
  },
  {
    id: 'p2',
    nome: 'Limpeza do Rio Tietê',
    local: 'São Paulo, BR',
    operador: 'Aliança Águas Vivas',
    descricao:
      'Remoção contínua de plástico ao longo do trecho urbano do Rio Tietê, interceptando resíduos antes que cheguem ao interior do estado. Inclui ecobarreiras e mutirões com cooperativas de catadores locais.',
    precoPorCredito: 14,
    verificado: true,
    metaKg: 80000,
    removidoKg: 41200,
    cor: '#00b4d8',
    imagem:
      'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=800&q=80&auto=format&fit=crop',
  },
  {
    id: 'p3',
    nome: 'Manguezais de Recife',
    local: 'Pernambuco, BR',
    operador: 'Rede Manguezal Vivo',
    descricao:
      'Resgate de plástico preso nas raízes dos manguezais da região metropolitana de Recife, ecossistemas-berçário essenciais para a vida marinha. Trabalho manual de baixo impacto realizado por comunidades pesqueiras.',
    precoPorCredito: 22,
    verificado: false,
    metaKg: 30000,
    removidoKg: 9800,
    cor: '#2a9d8f',
    imagem:
      'https://images.unsplash.com/photo-1518467166778-b88f373ffec7?w=800&q=80&auto=format&fit=crop',
  },
  {
    id: 'p4',
    nome: 'Foz do Rio Amazonas',
    local: 'Pará, BR',
    operador: 'Coletivo Águas do Norte',
    descricao:
      'Interceptação de resíduos plásticos na foz do Rio Amazonas, um dos maiores transportadores de plástico para o Atlântico. Operação logística com embarcações regionais e pontos de triagem ribeirinhos.',
    precoPorCredito: 26,
    verificado: true,
    metaKg: 60000,
    removidoKg: 15300,
    cor: '#0a2540',
    imagem:
      'https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?w=800&q=80&auto=format&fit=crop',
  },
  {
    id: 'p5',
    nome: 'Coleta Costeira de Bali',
    local: 'Bali, Indonésia',
    operador: 'Ocean Guardians Bali',
    descricao:
      'Limpeza de praias e zonas costeiras de Bali durante a estação das monções, quando correntes trazem grandes volumes de plástico. Certificação internacional e rastreabilidade por lote de coleta.',
    precoPorCredito: 12,
    verificado: true,
    metaKg: 120000,
    removidoKg: 87600,
    cor: '#00b4d8',
    imagem:
      'https://images.unsplash.com/photo-1468413253725-0d5181091126?w=800&q=80&auto=format&fit=crop',
  },
  {
    id: 'p6',
    nome: 'Rios de Manila',
    local: 'Manila, Filipinas',
    operador: 'Pasig River Coalition',
    descricao:
      'Remoção de plástico nos rios urbanos de Manila, entre os mais poluídos do mundo, com rodas coletoras movidas a energia solar. Programa com forte componente social e geração de renda local.',
    precoPorCredito: 30,
    verificado: false,
    metaKg: 100000,
    removidoKg: 54100,
    cor: '#0077be',
    imagem:
      'https://images.unsplash.com/photo-1583213419-9637e9486b86?w=800&q=80&auto=format&fit=crop',
  },
]

export const getProjeto = (id) => projetos.find((p) => p.id === id)
