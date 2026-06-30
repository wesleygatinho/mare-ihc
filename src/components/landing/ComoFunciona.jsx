import { motion } from 'framer-motion'
import Container from '../Container'
import SectionHeading from '../SectionHeading'
import { passos } from '../../data/landing'

export default function ComoFunciona() {
  return (
    <section id="como-funciona" className="bg-white py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Como funciona"
          titulo="Do crédito ao impacto comprovado em 4 passos"
          subtitulo="Um fluxo simples para sua empresa começar a remover plástico ainda hoje."
        />

        <div className="relative mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Linha conectora (desktop) */}
          <div className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-turquesa/40 to-transparent lg:block" />

          {passos.map((passo, i) => {
            const Icon = passo.icon
            return (
              <motion.div
                key={passo.titulo}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative text-center"
              >
                <div className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradiente-oceano text-white shadow-glow">
                  <Icon size={24} />
                  <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-azul-profundo text-xs font-bold text-white">
                    {i + 1}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-bold text-azul-profundo">{passo.titulo}</h3>
                <p className="mt-2 text-sm leading-relaxed text-texto-medio">{passo.texto}</p>
              </motion.div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
