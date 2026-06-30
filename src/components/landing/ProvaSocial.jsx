import { motion } from 'framer-motion'
import Container from '../Container'
import { empresasConfiam } from '../../data/landing'

export default function ProvaSocial() {
  return (
    <section className="border-b border-azul-profundo/5 bg-branco-areia py-12">
      <Container>
        <p className="text-center text-xs font-bold uppercase tracking-[0.18em] text-texto-suave">
          Empresas que confiam na Maré
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-x-10 gap-y-6 sm:gap-x-14">
          {empresasConfiam.map((e, i) => {
            const Icon = e.icon
            return (
              <motion.div
                key={e.nome}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="flex items-center gap-2 text-texto-suave grayscale transition-all duration-300 hover:text-azul-oceano hover:grayscale-0"
              >
                <Icon size={22} strokeWidth={1.8} />
                <span className="text-lg font-bold tracking-tight">{e.nome}</span>
              </motion.div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
