import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import Container from '../Container'
import Button from '../Button'
import WaveDivider from '../WaveDivider'

export default function CTAFinal() {
  return (
    <section className="relative overflow-hidden bg-gradiente-oceano py-20 text-white sm:py-24">
      <div className="absolute inset-x-0 top-0 rotate-180">
        <WaveDivider fill="#ffffff" className="opacity-10" animado />
      </div>
      <Container className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
            Comece a remover plástico dos oceanos ainda hoje
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-white/90">
            Crie sua conta, escolha um projeto e gere seu primeiro certificado de impacto em
            minutos. Sem contrato, sem burocracia.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button to="/app/login" variante="branco" tamanho="lg" className="shadow-card-hover">
              Começar agora <ArrowRight size={18} />
            </Button>
            <Button href="#planos" variante="ghost-claro" tamanho="lg">
              Ver planos
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}
