import { useMemo, useState } from 'react'
import { Search, SlidersHorizontal, ArrowUpDown } from 'lucide-react'
import { projetos } from '../data/projetos'
import ProjetoCard from '../components/ProjetoCard'

export default function Marketplace() {
  const [busca, setBusca] = useState('')
  const [filtro, setFiltro] = useState('todos') // todos | verificados | naoVerificados
  const [ordem, setOrdem] = useState('relevancia') // relevancia | precoAsc | precoDesc | nome

  const lista = useMemo(() => {
    let r = projetos.filter((p) => {
      const texto = `${p.nome} ${p.local} ${p.operador}`.toLowerCase()
      return texto.includes(busca.trim().toLowerCase())
    })

    if (filtro === 'verificados') r = r.filter((p) => p.verificado)
    if (filtro === 'naoVerificados') r = r.filter((p) => !p.verificado)

    if (ordem === 'precoAsc') r = [...r].sort((a, b) => a.precoPorCredito - b.precoPorCredito)
    if (ordem === 'precoDesc') r = [...r].sort((a, b) => b.precoPorCredito - a.precoPorCredito)
    if (ordem === 'nome') r = [...r].sort((a, b) => a.nome.localeCompare(b.nome))

    return r
  }, [busca, filtro, ordem])

  return (
    <div>
      <div className="animate-fade-up">
        <h1 className="text-2xl font-bold text-azul-profundo sm:text-3xl">Marketplace</h1>
        <p className="mt-1 text-cinza-texto">
          Escolha projetos de remoção de plástico e financie operadores certificados.
        </p>
      </div>

      {/* Controles */}
      <div className="mt-6 flex animate-fade-up flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search
            size={18}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-cinza-texto"
          />
          <input
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Buscar por nome, local ou operador..."
            className="input-base pl-10"
          />
        </div>

        <div className="relative">
          <SlidersHorizontal
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-cinza-texto"
          />
          <select
            value={filtro}
            onChange={(e) => setFiltro(e.target.value)}
            className="input-base cursor-pointer appearance-none pl-9 pr-8 sm:w-52"
          >
            <option value="todos">Todos os projetos</option>
            <option value="verificados">Apenas verificados</option>
            <option value="naoVerificados">Em verificação</option>
          </select>
        </div>

        <div className="relative">
          <ArrowUpDown
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-cinza-texto"
          />
          <select
            value={ordem}
            onChange={(e) => setOrdem(e.target.value)}
            className="input-base cursor-pointer appearance-none pl-9 pr-8 sm:w-52"
          >
            <option value="relevancia">Ordenar: relevância</option>
            <option value="precoAsc">Menor preço</option>
            <option value="precoDesc">Maior preço</option>
            <option value="nome">Nome (A–Z)</option>
          </select>
        </div>
      </div>

      <p className="mt-4 text-sm text-cinza-texto">
        {lista.length} {lista.length === 1 ? 'projeto encontrado' : 'projetos encontrados'}
      </p>

      {/* Grade */}
      {lista.length === 0 ? (
        <div className="mt-6 card flex flex-col items-center justify-center p-12 text-center">
          <p className="font-semibold text-azul-profundo">Nenhum projeto encontrado</p>
          <p className="mt-1 text-sm text-cinza-texto">Tente ajustar a busca ou os filtros.</p>
        </div>
      ) : (
        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {lista.map((p, i) => (
            <ProjetoCard key={p.id} projeto={p} delay={i * 60} />
          ))}
        </div>
      )}
    </div>
  )
}
