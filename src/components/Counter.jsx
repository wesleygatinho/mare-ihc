import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'

// Número que anima de 0 até o valor quando entra na viewport.
export default function Counter({
  valor = 0,
  duracao = 1600,
  prefixo = '',
  sufixo = '',
  casas = 0,
  className = '',
  style,
}) {
  const ref = useRef(null)
  const emVista = useInView(ref, { once: true, margin: '-40px' })
  const [atual, setAtual] = useState(0)

  useEffect(() => {
    if (!emVista) return
    // Respeita prefers-reduced-motion: mostra o valor final direto.
    const semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (semMovimento) {
      setAtual(valor)
      return
    }
    let raf
    const inicio = performance.now()
    const animar = (agora) => {
      const t = Math.min(1, (agora - inicio) / duracao)
      // easeOutCubic para desacelerar no fim.
      const eased = 1 - Math.pow(1 - t, 3)
      setAtual(valor * eased)
      if (t < 1) raf = requestAnimationFrame(animar)
    }
    raf = requestAnimationFrame(animar)
    return () => cancelAnimationFrame(raf)
  }, [emVista, valor, duracao])

  const formatado = atual.toLocaleString('pt-BR', {
    minimumFractionDigits: casas,
    maximumFractionDigits: casas,
  })

  return (
    <span ref={ref} className={className} style={style}>
      {prefixo}
      {formatado}
      {sufixo}
    </span>
  )
}
