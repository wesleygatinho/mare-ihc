import { Minus, Plus } from 'lucide-react'

// Seletor de quantidade ( - N + ) em kg.
export default function Stepper({ valor, onChange, passo = 50, min = passo, max = 100000 }) {
  const ajustar = (delta) => {
    const proximo = Math.min(max, Math.max(min, valor + delta))
    onChange(proximo)
  }

  const digitar = (e) => {
    const n = parseInt(e.target.value.replace(/\D/g, ''), 10)
    if (Number.isNaN(n)) {
      onChange(min)
      return
    }
    onChange(Math.min(max, Math.max(min, n)))
  }

  return (
    <div className="inline-flex items-center rounded-xl border border-azul-profundo/10 bg-white">
      <button
        type="button"
        onClick={() => ajustar(-passo)}
        className="flex h-11 w-11 items-center justify-center rounded-l-xl text-azul-oceano transition-colors hover:bg-verde-agua/30 disabled:opacity-40"
        disabled={valor <= min}
        aria-label="Diminuir quantidade"
      >
        <Minus size={18} />
      </button>
      <input
        type="text"
        inputMode="numeric"
        value={valor}
        onChange={digitar}
        className="h-11 w-20 border-x border-azul-profundo/10 text-center text-base font-semibold text-azul-profundo focus:outline-none"
        aria-label="Quantidade em quilos"
      />
      <button
        type="button"
        onClick={() => ajustar(passo)}
        className="flex h-11 w-11 items-center justify-center rounded-r-xl text-azul-oceano transition-colors hover:bg-verde-agua/30 disabled:opacity-40"
        disabled={valor >= max}
        aria-label="Aumentar quantidade"
      >
        <Plus size={18} />
      </button>
    </div>
  )
}
