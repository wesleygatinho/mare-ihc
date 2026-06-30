import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import Container from '../Container'
import SectionHeading from '../SectionHeading'
import { faq } from '../../data/landing'

function Item({ p, r, aberto, onToggle }) {
  return (
    <div className="card overflow-hidden">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 p-5 text-left"
        aria-expanded={aberto}
      >
        <span className="font-semibold text-azul-profundo">{p}</span>
        <ChevronDown
          size={20}
          className={`shrink-0 text-azul-oceano transition-transform duration-300 ${
            aberto ? 'rotate-180' : ''
          }`}
        />
      </button>
      <AnimatePresence initial={false}>
        {aberto && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <p className="px-5 pb-5 leading-relaxed text-texto-medio">{r}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FAQ() {
  const [ativo, setAtivo] = useState(0)

  return (
    <section className="bg-white py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Dúvidas"
          titulo="Perguntas frequentes"
          subtitulo="O essencial para entender como a Maré funciona antes de começar."
        />

        <div className="mx-auto mt-12 max-w-3xl space-y-3">
          {faq.map((f, i) => (
            <Item
              key={f.p}
              p={f.p}
              r={f.r}
              aberto={ativo === i}
              onToggle={() => setAtivo(ativo === i ? -1 : i)}
            />
          ))}
        </div>
      </Container>
    </section>
  )
}
