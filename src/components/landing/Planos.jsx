import { motion } from 'framer-motion'
import { Check, Sparkles } from 'lucide-react'
import Container from '../Container'
import SectionHeading from '../SectionHeading'
import Button from '../Button'
import { planos } from '../../data/landing'

export default function Planos() {
  return (
    <section id="planos" className="bg-white py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Planos"
          titulo="Escolha o ritmo do seu impacto"
          subtitulo="Comece com créditos avulsos ou assine para ter previsibilidade, relatórios e selo de marca."
        />

        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3">
          {planos.map((plano, i) => (
            <motion.div
              key={plano.nome}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative flex flex-col rounded-2xl p-7 ${
                plano.destaque
                  ? 'bg-gradiente-profundidade text-white shadow-glow ring-2 ring-turquesa lg:-my-2 lg:py-9'
                  : 'card'
              }`}
            >
              {plano.destaque && (
                <span className="absolute -top-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 rounded-full bg-turquesa px-3 py-1 text-xs font-bold text-azul-profundo">
                  <Sparkles size={13} /> Mais popular
                </span>
              )}

              <h3 className={`text-lg font-bold ${plano.destaque ? 'text-white' : 'text-azul-profundo'}`}>
                {plano.nome}
              </h3>
              <p className={`mt-1 text-sm ${plano.destaque ? 'text-verde-agua' : 'text-texto-medio'}`}>
                {plano.descricao}
              </p>

              <div className="mt-5 flex items-baseline gap-1">
                <span className={`text-3xl font-bold ${plano.destaque ? 'text-white' : 'text-azul-profundo'}`}>
                  {plano.preco}
                </span>
                {plano.periodo && (
                  <span className={plano.destaque ? 'text-verde-agua' : 'text-texto-medio'}>
                    {plano.periodo}
                  </span>
                )}
              </div>

              <ul className="mt-6 flex-1 space-y-3">
                {plano.recursos.map((r) => (
                  <li key={r} className="flex items-start gap-2.5 text-sm">
                    <Check
                      size={18}
                      className={`mt-0.5 shrink-0 ${plano.destaque ? 'text-turquesa' : 'text-verde-sucesso'}`}
                    />
                    <span className={plano.destaque ? 'text-white/90' : 'text-texto-medio'}>{r}</span>
                  </li>
                ))}
              </ul>

              <Button
                to="/app/login"
                variante={plano.destaque ? 'branco' : 'primario'}
                tamanho="lg"
                className="mt-7 w-full"
              >
                {plano.cta}
              </Button>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  )
}
