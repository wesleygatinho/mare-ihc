import { ArrowRight } from 'lucide-react'
import Container from '../Container'
import SectionHeading from '../SectionHeading'
import Button from '../Button'
import ProjetoCard from '../ProjetoCard'
import { projetos } from '../../data/projetos'

export default function PreviaMarketplace() {
  const destaque = projetos.slice(0, 3)

  return (
    <section className="bg-branco-areia py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Marketplace"
          titulo="Projetos prontos para receber seu apoio"
          subtitulo="Operadores reais de remoção de plástico, com preço transparente por quilo e progresso de meta visível."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {destaque.map((p, i) => (
            <ProjetoCard key={p.id} projeto={p} delay={i * 80} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button to="/app/marketplace" variante="secundario" tamanho="lg">
            Ver todos os projetos <ArrowRight size={18} />
          </Button>
        </div>
      </Container>
    </section>
  )
}
