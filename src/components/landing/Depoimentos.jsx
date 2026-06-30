import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'
import Container from '../Container'
import SectionHeading from '../SectionHeading'
import { depoimentos } from '../../data/landing'

export default function Depoimentos() {
  return (
    <section className="bg-branco-areia py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Depoimentos"
          titulo="Quem usa a Maré para comprovar impacto"
          subtitulo="Gestores de ESG e finanças que transformaram metas ambientais em indicadores auditáveis."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {depoimentos.map((d, i) => (
            <motion.figure
              key={d.nome}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="card flex flex-col p-7"
            >
              <Quote size={28} className="text-turquesa" />
              <blockquote className="mt-4 flex-1 leading-relaxed text-azul-profundo/90">
                “{d.texto}”
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-azul-profundo/5 pt-5">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-azul-profundo text-sm font-bold text-white">
                  {d.iniciais}
                </span>
                <div>
                  <p className="text-sm font-bold text-azul-profundo">{d.nome}</p>
                  <p className="text-xs text-texto-medio">{d.cargo}</p>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </Container>
    </section>
  )
}
