// Card de métrica do dashboard: rótulo pequeno + número grande.
export default function KpiCard({ icon: Icon, rotulo, valor, sufixo, cor = '#0077be', delay = 0 }) {
  return (
    <div
      className="card animate-fade-up p-5 transition-shadow hover:shadow-card-hover"
      style={{ animationDelay: `${delay}ms` }}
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
        <span className="text-3xl font-bold text-azul-profundo">{valor}</span>
        {sufixo && <span className="text-sm font-medium text-cinza-texto">{sufixo}</span>}
      </div>
    </div>
  )
}
