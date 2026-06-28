import { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { MapPin, ArrowLeft, Waves, User, ShieldCheck, Lock } from 'lucide-react'
import { getProjeto } from '../data/projetos'
import { useStore } from '../context/StoreContext'
import Badge from '../components/Badge'
import Stepper from '../components/Stepper'
import { formatarBRL, formatarNumero } from '../utils/formato'

export default function DetalheProjeto() {
  const { id } = useParams()
  const navigate = useNavigate()
  const projeto = getProjeto(id)
  const { finalizarCompra } = useStore()
  const [quantidade, setQuantidade] = useState(100)

  if (!projeto) {
    return (
      <div className="card p-12 text-center">
        <p className="font-semibold text-azul-profundo">Projeto não encontrado.</p>
        <Link to="/marketplace" className="btn-primario mt-4">
          Voltar ao marketplace
        </Link>
      </div>
    )
  }

  const progresso = Math.min(100, Math.round((projeto.removidoKg / projeto.metaKg) * 100))
  const total = quantidade * projeto.precoPorCredito

  const comprar = () => {
    const cert = finalizarCompra({ projetoId: projeto.id, quantidadeKg: quantidade })
    if (cert) {
      navigate('/certificados', { state: { sucesso: cert.id } })
    }
  }

  return (
    <div className="animate-fade-up">
      <button
        onClick={() => navigate(-1)}
        className="mb-5 inline-flex items-center gap-1 text-sm font-semibold text-cinza-texto transition-colors hover:text-azul-profundo"
      >
        <ArrowLeft size={16} /> Voltar
      </button>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Coluna esquerda */}
        <div className="lg:col-span-2">
          <div
            className="relative flex h-64 items-center justify-center overflow-hidden rounded-xl sm:h-80"
            style={{ background: `linear-gradient(135deg, ${projeto.cor}, #0a2540)` }}
          >
            <Waves size={180} className="text-white/15" strokeWidth={1} />
            <div className="absolute left-4 top-4">
              <Badge verificado={projeto.verificado} />
            </div>
          </div>

          <div className="mt-6">
            <h1 className="text-2xl font-bold text-azul-profundo sm:text-3xl">{projeto.nome}</h1>
            <p className="mt-2 flex items-center gap-1.5 text-cinza-texto">
              <MapPin size={16} /> {projeto.local}
            </p>
          </div>

          <p className="mt-5 leading-relaxed text-azul-profundo/80">{projeto.descricao}</p>

          {/* Progresso */}
          <div className="card mt-6 p-5">
            <div className="flex items-center justify-between text-sm">
              <span className="font-semibold text-azul-profundo">Progresso da meta</span>
              <span className="text-cinza-texto">
                {formatarNumero(projeto.removidoKg)} / {formatarNumero(projeto.metaKg)} kg
              </span>
            </div>
            <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-verde-agua/40">
              <div
                className="h-full rounded-full bg-gradient-to-r from-turquesa to-azul-oceano transition-all"
                style={{ width: `${progresso}%` }}
              />
            </div>
            <p className="mt-2 text-sm font-semibold text-turquesa">{progresso}% concluído</p>
          </div>

          {/* Card do operador */}
          <div className="card mt-6 flex items-center gap-4 p-5">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-azul-profundo text-white">
              <User size={24} />
            </span>
            <div className="flex-1">
              <p className="text-xs font-semibold uppercase tracking-wide text-cinza-texto">
                Operador responsável
              </p>
              <p className="text-base font-bold text-azul-profundo">{projeto.operador}</p>
              <p className="text-sm text-cinza-texto">{projeto.local}</p>
            </div>
            {projeto.verificado && (
              <span className="flex items-center gap-1 text-sm font-semibold text-verde-sucesso">
                <ShieldCheck size={18} /> Certificado
              </span>
            )}
          </div>
        </div>

        {/* Coluna direita: painel de compra */}
        <div className="lg:col-span-1">
          <div className="card sticky top-24 p-6">
            <p className="text-sm text-cinza-texto">Preço por crédito (1 kg)</p>
            <p className="text-3xl font-bold text-azul-oceano">
              {formatarBRL(projeto.precoPorCredito)}
            </p>

            <div className="my-5 h-px bg-azul-profundo/5" />

            <label className="mb-2 block text-sm font-semibold text-azul-profundo">
              Quantidade (kg de plástico)
            </label>
            <Stepper valor={quantidade} onChange={setQuantidade} passo={50} min={50} />

            <div className="mt-4 flex flex-wrap gap-2">
              {[100, 500, 1000].map((q) => (
                <button
                  key={q}
                  onClick={() => setQuantidade(q)}
                  className="rounded-lg border border-azul-profundo/10 px-3 py-1.5 text-xs font-semibold text-cinza-texto transition-colors hover:border-azul-oceano hover:text-azul-oceano"
                >
                  {formatarNumero(q)} kg
                </button>
              ))}
            </div>

            <div className="mt-6 space-y-2 rounded-xl bg-branco-areia p-4">
              <div className="flex items-center justify-between text-sm text-cinza-texto">
                <span>
                  {formatarNumero(quantidade)} kg × {formatarBRL(projeto.precoPorCredito)}
                </span>
                <span>{formatarBRL(total)}</span>
              </div>
              <div className="flex items-center justify-between border-t border-azul-profundo/5 pt-2">
                <span className="font-semibold text-azul-profundo">Total</span>
                <span className="text-xl font-bold text-azul-profundo">{formatarBRL(total)}</span>
              </div>
            </div>

            <button onClick={comprar} className="btn-primario mt-5 w-full py-3 text-base">
              Finalizar compra
            </button>

            <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-xs text-cinza-texto">
              <Lock size={13} /> Compra simulada — sem pagamento real.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
