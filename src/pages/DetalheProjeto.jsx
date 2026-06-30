import { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import {
  MapPin,
  ArrowLeft,
  Waves,
  User,
  ShieldCheck,
  ShieldAlert,
  Lock,
  Recycle,
  Target,
  Globe2,
} from 'lucide-react'
import { getProjeto } from '../data/projetos'
import { useStore } from '../context/StoreContext'
import { useToast } from '../context/ToastContext'
import { garrafasEquivalentes } from '../data/kpis'
import Badge from '../components/Badge'
import Stepper from '../components/Stepper'
import { formatarBRL, formatarNumero } from '../utils/formato'

const ABAS = [
  { id: 'sobre', rotulo: 'Sobre' },
  { id: 'verificacao', rotulo: 'Verificação' },
  { id: 'operador', rotulo: 'Operador' },
  { id: 'impacto', rotulo: 'Impacto' },
]

export default function DetalheProjeto() {
  const { id } = useParams()
  const navigate = useNavigate()
  const projeto = getProjeto(id)
  const { finalizarCompra } = useStore()
  const { toast } = useToast()
  const [quantidade, setQuantidade] = useState(100)
  const [aba, setAba] = useState('sobre')
  const [imgOk, setImgOk] = useState(Boolean(projeto?.imagem))

  if (!projeto) {
    return (
      <div className="card p-12 text-center">
        <p className="font-semibold text-azul-profundo">Projeto não encontrado.</p>
        <Link to="/app/marketplace" className="btn-primario mt-4">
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
      toast(`Compra de ${formatarNumero(quantidade)} kg finalizada com sucesso!`, 'sucesso')
      navigate('/app/certificados', { state: { sucesso: cert.id } })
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
            {imgOk ? (
              <img
                src={projeto.imagem}
                alt={`Projeto ${projeto.nome} em ${projeto.local}`}
                onError={() => setImgOk(false)}
                className="absolute inset-0 h-full w-full object-cover"
              />
            ) : (
              <Waves size={180} className="text-white/15" strokeWidth={1} />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-azul-profundo/60 via-transparent to-transparent" />
            <div className="absolute left-4 top-4">
              <Badge verificado={projeto.verificado} />
            </div>
            <div className="absolute bottom-4 left-4 right-4">
              <h1 className="text-2xl font-bold text-white drop-shadow sm:text-3xl">{projeto.nome}</h1>
              <p className="mt-1 flex items-center gap-1.5 text-white/90">
                <MapPin size={16} /> {projeto.local}
              </p>
            </div>
          </div>

          {/* Abas */}
          <div className="mt-6 flex gap-1 overflow-x-auto border-b border-azul-profundo/10">
            {ABAS.map((a) => (
              <button
                key={a.id}
                onClick={() => setAba(a.id)}
                className={`relative whitespace-nowrap px-4 py-3 text-sm font-semibold transition-colors ${
                  aba === a.id ? 'text-azul-oceano' : 'text-cinza-texto hover:text-azul-profundo'
                }`}
              >
                {a.rotulo}
                {aba === a.id && (
                  <span className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-azul-oceano" />
                )}
              </button>
            ))}
          </div>

          <div className="mt-5 min-h-[180px]">
            {aba === 'sobre' && (
              <div className="animate-fade-in space-y-4">
                <p className="leading-relaxed text-azul-profundo/80">{projeto.descricao}</p>
                <div className="card p-5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-semibold text-azul-profundo">Progresso da meta</span>
                    <span className="text-cinza-texto">
                      {formatarNumero(projeto.removidoKg)} / {formatarNumero(projeto.metaKg)} kg
                    </span>
                  </div>
                  <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-verde-agua/40">
                    <div
                      className="h-full rounded-full bg-gradiente-oceano transition-all"
                      style={{ width: `${progresso}%` }}
                    />
                  </div>
                  <p className="mt-2 text-sm font-semibold text-turquesa">{progresso}% concluído</p>
                </div>
              </div>
            )}

            {aba === 'verificacao' && (
              <div className="animate-fade-in card flex items-start gap-4 p-5">
                <span
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
                    projeto.verificado
                      ? 'bg-verde-sucesso/10 text-verde-sucesso'
                      : 'bg-cinza-texto/10 text-cinza-texto'
                  }`}
                >
                  {projeto.verificado ? <ShieldCheck size={24} /> : <ShieldAlert size={24} />}
                </span>
                <div>
                  <p className="text-base font-bold text-azul-profundo">
                    {projeto.verificado ? 'Operação verificada' : 'Em processo de verificação'}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-cinza-texto">
                    {projeto.verificado
                      ? 'Este operador passou por checagem documental dos volumes de coleta. Cada lote é rastreável até a região e a data de remoção, e o certificado emitido reflete esses dados.'
                      : 'Este projeto está sendo avaliado pela equipe da Maré. A coleta acontece, mas a auditoria documental dos volumes ainda está em andamento — por isso o crédito tem preço diferenciado.'}
                  </p>
                </div>
              </div>
            )}

            {aba === 'operador' && (
              <div className="animate-fade-in card flex items-center gap-4 p-5">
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
            )}

            {aba === 'impacto' && (
              <div className="animate-fade-in grid grid-cols-1 gap-4 sm:grid-cols-3">
                <ImpactoItem
                  icon={Recycle}
                  cor="#0077be"
                  valor={`${formatarNumero(projeto.removidoKg)} kg`}
                  rotulo="já removidos"
                />
                <ImpactoItem
                  icon={Target}
                  cor="#2a9d8f"
                  valor={`${formatarNumero(garrafasEquivalentes(projeto.removidoKg))}`}
                  rotulo="garrafas PET equivalentes"
                />
                <ImpactoItem
                  icon={Globe2}
                  cor="#00b4d8"
                  valor={projeto.local.split(',').pop().trim()}
                  rotulo="região atendida"
                />
              </div>
            )}
          </div>
        </div>

        {/* Coluna direita: painel de compra (sticky) */}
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

function ImpactoItem({ icon: Icon, valor, rotulo, cor }) {
  return (
    <div className="card p-5">
      <span
        className="flex h-10 w-10 items-center justify-center rounded-xl"
        style={{ backgroundColor: `${cor}1a`, color: cor }}
      >
        <Icon size={20} />
      </span>
      <p className="mt-3 text-xl font-bold text-azul-profundo">{valor}</p>
      <p className="text-sm text-cinza-texto">{rotulo}</p>
    </div>
  )
}
