import { Link } from 'react-router-dom'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts'
import { Trash2, ShoppingBag, FolderHeart, Target, ArrowRight, Waves, Info } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import KpiCard from '../components/KpiCard'
import ProgressRing from '../components/ProgressRing'
import { removidoPorMesBase, contextoOceano } from '../data/kpis'
import { getProjeto } from '../data/projetos'
import { formatarBRL, formatarData, formatarNumero } from '../utils/formato'

export default function Dashboard() {
  const {
    empresa,
    compras,
    totalRemovidoKg,
    totalCreditos,
    projetosApoiados,
    percentualMeta,
  } = useStore()

  // Soma as compras da demo ao mês corrente do gráfico base.
  const mesAtual = new Date().toLocaleDateString('pt-BR', { month: 'short' }).replace('.', '')
  const dados = [...removidoPorMesBase]
  if (totalRemovidoKg > 0) {
    dados.push({
      mes: mesAtual.charAt(0).toUpperCase() + mesAtual.slice(1),
      kg: totalRemovidoKg,
      atual: true,
    })
  }

  return (
    <div>
      {/* Cabeçalho da página */}
      <div className="animate-fade-up">
        <h1 className="text-2xl font-bold text-azul-profundo sm:text-3xl">Dashboard</h1>
        <p className="mt-1 text-cinza-texto">
          Olá, {empresa.responsavel.split(' ')[0]} — acompanhe o impacto ambiental da{' '}
          {empresa.nome}.
        </p>
      </div>

      {/* KPIs */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          icon={Trash2}
          rotulo="Plástico removido"
          numero={totalRemovidoKg}
          sufixo="kg"
          cor="#0077be"
          delay={0}
        />
        <KpiCard
          icon={ShoppingBag}
          rotulo="Créditos comprados"
          numero={totalCreditos}
          sufixo="créditos"
          cor="#00b4d8"
          delay={60}
        />
        <KpiCard
          icon={FolderHeart}
          rotulo="Projetos apoiados"
          numero={projetosApoiados}
          cor="#2a9d8f"
          delay={120}
        />
        <KpiCard
          icon={Target}
          rotulo="Meta anual"
          numero={Math.round(percentualMeta)}
          sufixoNum="%"
          sufixo="atingido"
          cor="#0a2540"
          delay={180}
        />
      </div>

      {/* Gráfico + painel lateral */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Gráfico principal */}
        <div className="card animate-fade-up p-5 lg:col-span-2" style={{ animationDelay: '120ms' }}>
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-azul-profundo">Plástico removido por mês</h2>
              <p className="text-sm text-cinza-texto">Quilos retirados de rios e oceanos</p>
            </div>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dados} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e6ebf0" />
                <XAxis dataKey="mes" tickLine={false} axisLine={false} tick={{ fill: '#5f6b7a', fontSize: 12 }} />
                <YAxis tickLine={false} axisLine={false} tick={{ fill: '#5f6b7a', fontSize: 12 }} />
                <Tooltip
                  cursor={{ fill: 'rgba(144,224,239,0.25)' }}
                  contentStyle={{
                    borderRadius: 12,
                    border: '1px solid #e6ebf0',
                    boxShadow: '0 8px 28px rgba(10,37,64,0.12)',
                    fontSize: 13,
                  }}
                  formatter={(v) => [`${formatarNumero(v)} kg`, 'Removido']}
                />
                <Bar dataKey="kg" radius={[6, 6, 0, 0]} maxBarSize={48}>
                  {dados.map((d, i) => (
                    <Cell key={i} fill={d.atual ? '#2a9d8f' : '#00b4d8'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Painel lateral: meta + compras recentes */}
        <div className="flex flex-col gap-6">
        {/* Anel de progresso da meta anual */}
        <div className="card animate-fade-up flex items-center gap-5 p-5" style={{ animationDelay: '150ms' }}>
          <ProgressRing valor={percentualMeta} tamanho={112} espessura={11}>
            <span className="text-2xl font-bold text-azul-profundo">
              {Math.round(percentualMeta)}%
            </span>
            <span className="text-[10px] uppercase tracking-wide text-cinza-texto">da meta</span>
          </ProgressRing>
          <div>
            <h2 className="text-base font-bold text-azul-profundo">Meta anual</h2>
            <p className="mt-1 text-sm text-cinza-texto">
              {formatarNumero(totalRemovidoKg)} de {formatarNumero(empresa.metaAnualKg)} kg
            </p>
            <p className="mt-2 text-xs text-cinza-texto">
              Faltam {formatarNumero(Math.max(0, empresa.metaAnualKg - totalRemovidoKg))} kg para
              concluir o ano.
            </p>
          </div>
        </div>

        <div className="card animate-fade-up p-5" style={{ animationDelay: '180ms' }}>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-bold text-azul-profundo">Compras recentes</h2>
            <Link to="/app/certificados" className="text-sm font-semibold text-azul-oceano hover:underline">
              Ver todas
            </Link>
          </div>

          {compras.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-xl bg-branco-areia px-4 py-10 text-center">
              <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-verde-agua/40 text-azul-oceano">
                <Waves size={22} />
              </span>
              <p className="text-sm font-medium text-azul-profundo">Nenhuma compra ainda</p>
              <p className="mt-1 text-xs text-cinza-texto">
                Apoie um projeto no marketplace para começar.
              </p>
              <Link to="/app/marketplace" className="btn-primario mt-4 text-sm">
                Ir ao marketplace <ArrowRight size={15} />
              </Link>
            </div>
          ) : (
            <ul className="space-y-3">
              {compras.slice(0, 5).map((c) => {
                const projeto = getProjeto(c.projetoId)
                return (
                  <li key={c.id} className="flex items-center gap-3">
                    <span
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white"
                      style={{ background: projeto?.cor ?? '#0077be' }}
                    >
                      <Waves size={18} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-azul-profundo">
                        {c.projetoNome}
                      </p>
                      <p className="text-xs text-cinza-texto">{formatarData(c.data)}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-verde-sucesso">
                        {formatarNumero(c.kg)} kg
                      </p>
                      <p className="text-xs text-cinza-texto">{formatarBRL(c.valor)}</p>
                    </div>
                  </li>
                )
              })}
            </ul>
          )}
        </div>
        </div>
      </div>

      {/* Faixa de contexto */}
      <div
        className="mt-6 flex animate-fade-up items-start gap-3 rounded-xl border border-turquesa/20 bg-verde-agua/20 p-4"
        style={{ animationDelay: '220ms' }}
      >
        <Info className="mt-0.5 shrink-0 text-azul-oceano" size={18} />
        <p className="text-sm text-azul-profundo">{contextoOceano}</p>
      </div>
    </div>
  )
}
