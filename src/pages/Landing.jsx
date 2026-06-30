import { useEffect } from 'react'
import LandingNavbar from '../components/landing/LandingNavbar'
import Hero from '../components/landing/Hero'
import ProvaSocial from '../components/landing/ProvaSocial'
import Problema from '../components/landing/Problema'
import ComoFunciona from '../components/landing/ComoFunciona'
import Impacto from '../components/landing/Impacto'
import PreviaMarketplace from '../components/landing/PreviaMarketplace'
import Planos from '../components/landing/Planos'
import Depoimentos from '../components/landing/Depoimentos'
import FAQ from '../components/landing/FAQ'
import CTAFinal from '../components/landing/CTAFinal'
import Footer from '../components/landing/Footer'

export default function Landing() {
  // Garante topo ao abrir a landing (caso venha de uma rota interna).
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="min-h-screen bg-white">
      <LandingNavbar />
      <main>
        <Hero />
        <ProvaSocial />
        <Problema />
        <ComoFunciona />
        <Impacto />
        <PreviaMarketplace />
        <Planos />
        <Depoimentos />
        <FAQ />
        <CTAFinal />
      </main>
      <Footer />
    </div>
  )
}
