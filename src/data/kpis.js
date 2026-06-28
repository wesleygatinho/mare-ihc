// Dados de contexto e séries mockadas para o dashboard.

// Número real para o pitch.
export const contextoOceano =
  'Cerca de 8 a 11 milhões de toneladas de plástico entram nos oceanos todos os anos.'

// Série base de "plástico removido por mês" (7 meses).
// As compras feitas na demo são somadas ao mês corrente no Dashboard.
export const removidoPorMesBase = [
  { mes: 'Dez', kg: 1200 },
  { mes: 'Jan', kg: 2400 },
  { mes: 'Fev', kg: 1800 },
  { mes: 'Mar', kg: 3200 },
  { mes: 'Abr', kg: 2600 },
  { mes: 'Mai', kg: 4100 },
  { mes: 'Jun', kg: 3500 },
]

// Equivalência aproximada para storytelling de impacto.
// ~20g por garrafa PET (média de garrafa de 500ml a 1L).
export const GRAMAS_POR_GARRAFA = 20
export const garrafasEquivalentes = (kg) =>
  Math.round((kg * 1000) / GRAMAS_POR_GARRAFA)
