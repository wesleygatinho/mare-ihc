import { Waves } from 'lucide-react'

// Loader de página inteira (landing/login) com identidade oceânica.
export function CarregandoPagina() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-gradiente-profundidade text-white">
      <span className="flex h-14 w-14 animate-flutuar items-center justify-center rounded-2xl bg-white/10 text-turquesa">
        <Waves size={28} />
      </span>
      <p className="text-sm font-medium text-verde-agua">Carregando…</p>
    </div>
  )
}

// Skeleton de conteúdo para telas internas (dentro do layout do app).
export function SkeletonTela() {
  return (
    <div className="animate-pulse">
      <div className="h-8 w-56 rounded-lg bg-azul-profundo/10" />
      <div className="mt-3 h-4 w-80 max-w-full rounded bg-azul-profundo/5" />
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-28 rounded-xl border border-azul-profundo/5 bg-white shadow-card" />
        ))}
      </div>
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="h-80 rounded-xl border border-azul-profundo/5 bg-white shadow-card lg:col-span-2" />
        <div className="h-80 rounded-xl border border-azul-profundo/5 bg-white shadow-card" />
      </div>
    </div>
  )
}
