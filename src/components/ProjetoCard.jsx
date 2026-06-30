import { useState } from 'react'
import { Link } from 'react-router-dom'
import { MapPin, ArrowRight, Waves } from 'lucide-react'
import Badge from './Badge'
import { formatarBRL } from '../utils/formato'

export default function ProjetoCard({ projeto, delay = 0 }) {
  const progresso = Math.min(100, Math.round((projeto.removidoKg / projeto.metaKg) * 100))
  const [imgOk, setImgOk] = useState(Boolean(projeto.imagem))

  return (
    <article
      className="card group flex animate-fade-up flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card-hover"
      style={{ animationDelay: `${delay}ms` }}
    >
      {/* Imagem real com fallback de gradiente. */}
      <div
        className="relative flex h-44 items-center justify-center overflow-hidden"
        style={{ background: `linear-gradient(135deg, ${projeto.cor}, #0a2540)` }}
      >
        {imgOk ? (
          <img
            src={projeto.imagem}
            alt={`Projeto ${projeto.nome} em ${projeto.local}`}
            loading="lazy"
            onError={() => setImgOk(false)}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <Waves
            size={120}
            className="text-white/15 transition-transform duration-500 group-hover:scale-110"
            strokeWidth={1.2}
          />
        )}
        {/* Véu para legibilidade do selo. */}
        <div className="absolute inset-0 bg-gradient-to-t from-azul-profundo/45 via-transparent to-transparent" />
        <div className="absolute left-3 top-3">
          <Badge verificado={projeto.verificado} />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-base font-bold leading-snug text-azul-profundo">{projeto.nome}</h3>
        <p className="mt-1 flex items-center gap-1 text-sm text-cinza-texto">
          <MapPin size={14} /> {projeto.local}
        </p>

        {/* Progresso */}
        <div className="mt-4">
          <div className="h-2 w-full overflow-hidden rounded-full bg-verde-agua/40">
            <div
              className="h-full rounded-full bg-gradiente-oceano transition-all"
              style={{ width: `${progresso}%` }}
            />
          </div>
          <p className="mt-1.5 text-xs text-cinza-texto">{progresso}% da meta removida</p>
        </div>

        <div className="mt-5 flex items-end justify-between">
          <div>
            <p className="text-xs text-cinza-texto">por crédito (kg)</p>
            <p className="text-lg font-bold text-azul-oceano">
              {formatarBRL(projeto.precoPorCredito)}
            </p>
          </div>
          <Link
            to={`/app/projeto/${projeto.id}`}
            className="inline-flex items-center gap-1 rounded-xl bg-azul-oceano px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-azul-profundo"
          >
            Ver projeto <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </article>
  )
}
