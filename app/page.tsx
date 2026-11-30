import Hero from '@/components/hero'
import { Contato, Projetos, Servicos, Sobre, Trajetoria } from '@/components/secoes'

export default function Home() {
  return (
    <main>
      <Hero />
      <Sobre />
      <Servicos />
      <Projetos />
      <Trajetoria />
      <Contato />
    </main>
  )
}
