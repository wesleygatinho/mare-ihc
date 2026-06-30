import { motion } from 'framer-motion'

// Cabeçalho de seção: eyebrow + título + subtítulo, com reveal no scroll.
export default function SectionHeading({
  eyebrow,
  titulo,
  subtitulo,
  centralizado = true,
  claro = false,
  className = '',
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`${centralizado ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'} ${className}`}
    >
      {eyebrow && (
        <span
          className={`mb-3 inline-block text-xs font-bold uppercase tracking-[0.18em] ${
            claro ? 'text-turquesa' : 'text-azul-oceano'
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`text-3xl font-bold leading-tight tracking-tight sm:text-4xl ${
          claro ? 'text-white' : 'text-azul-profundo'
        }`}
      >
        {titulo}
      </h2>
      {subtitulo && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            claro ? 'text-verde-agua' : 'text-texto-medio'
          }`}
        >
          {subtitulo}
        </p>
      )}
    </motion.div>
  )
}
