import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'

// Anel de progresso SVG animado (0–100%).
export default function ProgressRing({
  valor = 0,
  tamanho = 132,
  espessura = 12,
  cor = '#2a9d8f',
  trilha = '#90e0ef66',
  children,
}) {
  const ref = useRef(null)
  const emVista = useInView(ref, { once: true, margin: '-40px' })
  const [pct, setPct] = useState(0)

  const raio = (tamanho - espessura) / 2
  const circunf = 2 * Math.PI * raio
  const alvo = Math.max(0, Math.min(100, valor))

  useEffect(() => {
    if (!emVista) return
    const semMov = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (semMov) {
      setPct(alvo)
      return
    }
    let raf
    const inicio = performance.now()
    const dur = 1200
    const animar = (agora) => {
      const t = Math.min(1, (agora - inicio) / dur)
      const eased = 1 - Math.pow(1 - t, 3)
      setPct(alvo * eased)
      if (t < 1) raf = requestAnimationFrame(animar)
    }
    raf = requestAnimationFrame(animar)
    return () => cancelAnimationFrame(raf)
  }, [emVista, alvo])

  return (
    <div ref={ref} className="relative inline-flex items-center justify-center">
      <svg width={tamanho} height={tamanho} className="-rotate-90">
        <circle cx={tamanho / 2} cy={tamanho / 2} r={raio} fill="none" stroke={trilha} strokeWidth={espessura} />
        <circle
          cx={tamanho / 2}
          cy={tamanho / 2}
          r={raio}
          fill="none"
          stroke={cor}
          strokeWidth={espessura}
          strokeLinecap="round"
          strokeDasharray={circunf}
          strokeDashoffset={circunf - (pct / 100) * circunf}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">{children}</div>
    </div>
  )
}
