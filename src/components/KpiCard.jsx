import { motion } from 'framer-motion'
import Counter from './Counter'

// Card de métrica do dashboard: rótulo + número grande (animado quando `numero` é informado).
export default function KpiCard({
  icon: Icon,
  rotulo,
  valor,
  numero,
  prefixo = '',
  sufixoNum = '',
  casas = 0,
  sufixo,
  cor = '#0077be',
  delay = 0,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: delay / 1000 }}
      className="card p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover"
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wide text-cinza-texto">
          {rotulo}
        </span>
        {Icon && (
          <span
            className="flex h-9 w-9 items-center justify-center rounded-xl"
            style={{ backgroundColor: `${cor}1a`, color: cor }}
          >
            <Icon size={18} strokeWidth={2.2} />
          </span>
        )}
      </div>
      <div className="mt-3 flex items-baseline gap-1">
        <span className="text-3xl font-bold text-azul-profundo">
          {numero !== undefined ? (
            <Counter valor={numero} prefixo={prefixo} sufixo={sufixoNum} casas={casas} />
          ) : (
            valor
          )}
        </span>
        {sufixo && <span className="text-sm font-medium text-cinza-texto">{sufixo}</span>}
      </div>
    </motion.div>
  )
}
