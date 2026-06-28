// Helpers de formatação (pt-BR).

export const formatarBRL = (valor) =>
  valor.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 2,
  })

export const formatarKg = (kg) => `${kg.toLocaleString('pt-BR')} kg`

export const formatarNumero = (n) => n.toLocaleString('pt-BR')

export const formatarData = (iso) =>
  new Date(iso).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  })
