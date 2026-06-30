import { motion } from 'framer-motion'
import { ArrowRight, Play, Droplets } from 'lucide-react'
import Container from '../Container'
import Button from '../Button'
import Counter from '../Counter'
import WaveDivider from '../WaveDivider'

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradiente-profundidade pb-24 pt-28 text-white sm:pb-32 sm:pt-36">
      {/* Brilhos de profundidade */}
      <div
        className="pointer-events-none absolute inset-0 animate-brilho-pulso opacity-50"
        style={{
          background:
            'radial-gradient(circle at 18% 22%, #0077be 0%, transparent 42%), radial-gradient(circle at 82% 35%, #00b4d8 0%, transparent 38%)',
        }}
      />
      {/* Bolhas flutuantes */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <span className="absolute left-[12%] top-[30%] h-3 w-3 animate-flutuar rounded-full bg-turquesa/40" />
        <span className="absolute left-[80%] top-[24%] h-2 w-2 animate-flutuar rounded-full bg-verde-agua/50 [animation-delay:1.5s]" />
        <span className="absolute left-[65%] top-[60%] h-4 w-4 animate-flutuar rounded-full bg-turquesa/30 [animation-delay:0.8s]" />
      </div>

      <Container className="relative z-10">
        <div className="mx-auto max-w-3xl text-center">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-turquesa backdrop-blur"
          >
            <Droplets size={14} /> Economia Azul
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="mt-6 text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl"
          >
            Transforme o plástico dos oceanos em{' '}
            <span className="texto-gradiente">impacto que sua empresa comprova</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-verde-agua"
          >
            Compre créditos de remoção de plástico oceânico. 1 crédito = 1 kg retirado de rios e
            oceanos, financiando operadores certificados e gerando certificados prontos para o seu
            ESG.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24 }}
            className="mt-9 flex flex-wrap items-center justify-center gap-3"
          >
            <Button to="/app/login" variante="primario" tamanho="lg" className="shadow-glow">
              Começar agora <ArrowRight size={18} />
            </Button>
            <Button href="#como-funciona" variante="ghost-claro" tamanho="lg">
              <Play size={16} /> Como funciona
            </Button>
          </motion.div>

          {/* Contador animado */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.36 }}
            className="mt-14 flex flex-col items-center"
          >
            <Counter
              valor={462800}
              sufixo=" kg"
              className="text-4xl font-bold text-white sm:text-5xl"
            />
            <p className="mt-2 text-sm uppercase tracking-wide text-verde-agua/80">
              de plástico já removidos pela rede
            </p>
          </motion.div>
        </div>
      </Container>

      {/* Ondas animadas na base */}
      <div className="absolute inset-x-0 bottom-0">
        <WaveDivider fill="#0077be" animado className="opacity-30" />
        <WaveDivider fill="#f8f9fa" className="-mt-8 sm:-mt-12" />
      </div>
    </section>
  )
}
