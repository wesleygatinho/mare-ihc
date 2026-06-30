import { Link } from 'react-router-dom'

// Botão polimórfico (link interno, âncora ou <button>) com variantes do design system.
const variantes = {
  primario:
    'bg-azul-oceano text-white shadow-sm hover:bg-azul-profundo focus-visible:ring-2 focus-visible:ring-turquesa focus-visible:ring-offset-2',
  secundario:
    'border border-azul-oceano/40 bg-transparent text-azul-oceano hover:bg-verde-agua/30 focus-visible:ring-2 focus-visible:ring-turquesa focus-visible:ring-offset-2',
  ghost:
    'bg-transparent text-azul-profundo hover:bg-azul-profundo/5 focus-visible:ring-2 focus-visible:ring-turquesa',
  branco:
    'bg-white text-azul-profundo shadow-sm hover:bg-espuma focus-visible:ring-2 focus-visible:ring-white/70',
  'ghost-claro':
    'bg-white/10 text-white hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-white/70',
}

const tamanhos = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-6 py-3 text-base',
}

export default function Button({
  children,
  variante = 'primario',
  tamanho = 'md',
  to,
  href,
  className = '',
  ...props
}) {
  const classe = `inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${variantes[variante]} ${tamanhos[tamanho]} ${className}`

  if (to) {
    return (
      <Link to={to} className={classe} {...props}>
        {children}
      </Link>
    )
  }
  if (href) {
    return (
      <a href={href} className={classe} {...props}>
        {children}
      </a>
    )
  }
  return (
    <button className={classe} {...props}>
      {children}
    </button>
  )
}
