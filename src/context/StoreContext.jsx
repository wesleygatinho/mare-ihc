import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { empresa as empresaBase } from '../data/empresa'
import { getProjeto } from '../data/projetos'

const StoreContext = createContext(null)

const STORAGE_KEY = 'mare:estado:v1'

function carregarEstado() {
  try {
    const bruto = localStorage.getItem(STORAGE_KEY)
    if (!bruto) return null
    return JSON.parse(bruto)
  } catch {
    return null
  }
}

export function StoreProvider({ children }) {
  const inicial = carregarEstado()

  // carrinho: itens { projetoId, quantidadeKg }
  const [carrinho, setCarrinho] = useState(inicial?.carrinho ?? [])
  // compras finalizadas -> cada uma é um certificado
  const [compras, setCompras] = useState(inicial?.compras ?? [])
  // dados da empresa (editáveis em memória/localStorage)
  const [empresa, setEmpresa] = useState(inicial?.empresa ?? empresaBase)

  useEffect(() => {
    const estado = { carrinho, compras, empresa }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(estado))
    } catch {
      /* ignora quota/privacidade */
    }
  }, [carrinho, compras, empresa])

  function adicionarAoCarrinho(projetoId, quantidadeKg) {
    setCarrinho((atual) => {
      const existente = atual.find((i) => i.projetoId === projetoId)
      if (existente) {
        return atual.map((i) =>
          i.projetoId === projetoId
            ? { ...i, quantidadeKg: i.quantidadeKg + quantidadeKg }
            : i,
        )
      }
      return [...atual, { projetoId, quantidadeKg }]
    })
  }

  function removerDoCarrinho(projetoId) {
    setCarrinho((atual) => atual.filter((i) => i.projetoId !== projetoId))
  }

  // Compra direta de um projeto (fluxo do checkout) -> gera certificado.
  function finalizarCompra({ projetoId, quantidadeKg }) {
    const projeto = getProjeto(projetoId)
    if (!projeto || quantidadeKg <= 0) return null

    const valor = quantidadeKg * projeto.precoPorCredito
    const certificado = {
      id: gerarNumeroCertificado(compras.length + 1),
      projetoId,
      projetoNome: projeto.nome,
      operador: projeto.operador,
      local: projeto.local,
      kg: quantidadeKg,
      precoPorCredito: projeto.precoPorCredito,
      valor,
      data: new Date().toISOString(),
    }

    setCompras((atual) => [certificado, ...atual])
    // limpa o item correspondente do carrinho, se houver
    setCarrinho((atual) => atual.filter((i) => i.projetoId !== projetoId))
    return certificado
  }

  function removerCompra(id) {
    setCompras((atual) => atual.filter((c) => c.id !== id))
  }

  function atualizarEmpresa(parcial) {
    setEmpresa((atual) => ({ ...atual, ...parcial }))
  }

  // Derivados de impacto
  const derivados = useMemo(() => {
    const totalRemovidoKg = compras.reduce((acc, c) => acc + c.kg, 0)
    const totalCreditos = totalRemovidoKg // 1 crédito = 1 kg
    const totalInvestido = compras.reduce((acc, c) => acc + c.valor, 0)
    const projetosApoiados = new Set(compras.map((c) => c.projetoId)).size
    const percentualMeta = empresa.metaAnualKg
      ? Math.min(100, (totalRemovidoKg / empresa.metaAnualKg) * 100)
      : 0
    return {
      totalRemovidoKg,
      totalCreditos,
      totalInvestido,
      projetosApoiados,
      percentualMeta,
    }
  }, [compras, empresa.metaAnualKg])

  const valor = {
    carrinho,
    compras,
    empresa,
    ...derivados,
    adicionarAoCarrinho,
    removerDoCarrinho,
    finalizarCompra,
    removerCompra,
    atualizarEmpresa,
  }

  return <StoreContext.Provider value={valor}>{children}</StoreContext.Provider>
}

function gerarNumeroCertificado(seq) {
  const ano = new Date().getFullYear()
  const n = String(seq).padStart(4, '0')
  return `MARE-${ano}-${n}`
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore deve ser usado dentro de <StoreProvider>')
  return ctx
}
