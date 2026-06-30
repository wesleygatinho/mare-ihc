import { motion } from 'framer-motion'
import { Scale, Anchor } from 'lucide-react'
import Container from '../Container'
import SectionHeading from '../SectionHeading'
import Counter from '../Counter'
import { problema } from '../../data/landing'

function Coluna({ icon: Icon, dados, cor, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay }}
      className="card p-7"
    >
      <span
        className="flex h-12 w-12 items-center justify-center rounded-xl"
        style={{ backgroundColor: `${cor}1a`, color: cor }}
      >
        <Icon size={24} />
      </span>
      <h3 className="mt-5 text-xl font-bold text-azul-profundo">{dados.titulo}</h3>
      <p className="mt-3 leading-relaxed text-texto-medio">{dados.texto}</p>
      <div className="mt-6 grid grid-cols-2 gap-4 border-t border-azul-profundo/5 pt-6">
        {dados.pontos.map((p) => (
          <div key={p.rotulo}>
            <Counter
              valor={p.valor}
              sufixo={p.sufixo}
              className="text-2xl font-bold"
              style={{ color: cor }}
            />
            <p className="mt-1 text-xs leading-snug text-texto-medio">{p.rotulo}</p>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

export default function Problema() {
  return (
    <section id="sobre" className="bg-branco-areia py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="O problema"
          titulo="Duas pontas que não se encontram"
          subtitulo="De um lado, empresas pressionadas a comprovar impacto ambiental. Do outro, quem remove o plástico todo dia sem receita previsível. A Maré conecta os dois."
        />
        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <Coluna icon={Scale} dados={problema.pressao} cor="#0077be" delay={0} />
          <Coluna icon={Anchor} dados={problema.operadores} cor="#e76f51" delay={0.1} />
        </div>
      </Container>
    </section>
  )
}
