'use client'

import Elias from '@/components/ui/elias-author-hero'
import type { EliasProps } from '@/components/ui/elias-author-hero'
import { CONTATO } from '@/lib/conteudo'

// Os "livros" do hero viram os projetos e áreas em destaque
const LIVROS: NonNullable<EliasProps['books']> = [
  {
    label: 'Projeto em destaque',
    title: 'PrevIA Hydro',
    coverLines: ['PrevIA', 'Hydro'],
    topics: ['ESP32', 'Web', 'Dados'],
    art: 'path',
    colors: { cover: '#d6e2f2', type: '#0a0b0d', spine: '#0b2a5b' },
    chapter: 'Projeto acadêmico',
    chapterTitle: 'Alerta de enchentes',
    text: 'Sensores ESP32 medem o nível dos rios e um painel web mostra, em tempo real, quanto falta para a cota crítica.'
  },
  {
    label: 'No dia a dia',
    title: 'Automações n8n',
    coverLines: ['Auto-', 'mações', 'n8n'],
    topics: ['n8n', 'CRM', 'IA'],
    art: 'lamp',
    colors: { cover: '#e3e8f0', type: '#0a0b0d', spine: '#0a0b0d' },
    chapter: 'Estágio',
    chapterTitle: 'Fluxos que rodam sozinhos',
    text: 'Configuro, acompanho e corrijo automações no n8n, com fluxos de atendimento ligados ao CRM e apoio de IA.'
  },
  {
    label: 'Também faço',
    title: 'Dados com Power BI',
    coverLines: ['Dados', 'com', 'Power BI'],
    topics: ['Power BI', 'Análise'],
    art: 'days',
    colors: { cover: '#dbe5f3', type: '#0a0b0d', spine: '#3d6fb8' },
    chapter: 'Análise',
    chapterTitle: 'Números que contam algo',
    text: 'Painéis claros para acompanhar resultados e decidir com base em dados, não em achismo.'
  },
  {
    label: 'Também faço',
    title: 'IA no dia a dia',
    coverLines: ['IA no', 'dia a', 'dia'],
    topics: ['ChatGPT', 'Claude'],
    art: 'sunrise',
    colors: { cover: '#e6edf7', type: '#0a0b0d', spine: '#071a3a' },
    chapter: 'IA generativa',
    chapterTitle: 'Ferramenta, não mágica',
    text: 'Uso IA generativa como parte do processo: para pensar, escrever, analisar e acelerar as automações.'
  }
]

export default function Hero() {
  return (
    <Elias
      // Sempre anima, mesmo se o Windows/navegador do visitante pedir "menos movimento"
      reducedMotion={false}
      brand={{ name: 'Murillo', href: '#top' }}
      navLinks={{
        left: [
          { label: 'Início', href: '#top', active: true },
          { label: 'Sobre', href: '#sobre' }
        ],
        right: [
          { label: 'Projetos', href: '#projetos' },
          { label: 'Contato', href: '#contato' }
        ]
      }}
      navCta={{ label: 'Fale comigo', href: '#contato' }}
      navStatus={{ label: 'Disponível', detail: 'Aberto a oportunidades' }}
      name={{ first: 'Murillo', last: 'Serrano' }}
      nameSizing={{ first: 206, last: 207, mobileFirst: 19.4, mobileLast: 17.6, portraitOffset: 140 }}
      intro={{
        roles: ['Software', 'Automação', 'IA'],
        headline: ['Tecnologia e IA', 'para automatizar', 'o que importa.'],
        description:
          'Estudante de Engenharia de Software na FIAP e técnico em Mecatrônica. Crio automações, fluxos com IA e projetos web que resolvem problemas reais.'
      }}
      portrait={{
        src: '/murillo-recorte.webp',
        width: 853,
        height: 1161,
        alt: 'Murillo Serrano sorrindo, de camisa social azul-clara'
      }}
      books={LIVROS}
      bookCard={{ href: '#projetos', open: 'Abrir', close: 'Fechar e ver o próximo', folio: '1', readAbout: 'Ver' }}
      flows={{
        eyebrow: 'Automação ao vivo',
        running: 'Executando etapa',
        run: 'Rodar de novo',
        next: 'Próximo fluxo',
        items: [
          {
            title: 'Novo cliente no WhatsApp',
            steps: [
              { app: 'WhatsApp', text: 'Chega a mensagem de um cliente' },
              { app: 'IA', text: 'Entende o pedido: orçamento' },
              { app: 'CRM', text: 'Cria o lead e avisa o vendedor' },
              { app: 'WhatsApp', text: 'Responde o cliente na hora' }
            ],
            result: 'Cliente atendido em segundos'
          },
          {
            title: 'Alerta de enchente · PrevIA Hydro',
            steps: [
              { app: 'ESP32', text: 'Sensor mede o nível do rio' },
              { app: 'API', text: 'Envia a leitura para o painel' },
              { app: 'Regra', text: 'Compara com a cota crítica' },
              { app: 'Painel', text: 'Mostra o alerta em tempo real' }
            ],
            result: 'Alerta no ar antes do rio subir'
          },
          {
            title: 'Relatório da semana',
            steps: [
              { app: 'Agenda', text: 'Toda segunda, às 8h' },
              { app: 'Planilha', text: 'Junta os números da semana' },
              { app: 'Power BI', text: 'Atualiza o painel' },
              { app: 'E-mail', text: 'Envia o resumo para o time' }
            ],
            result: 'Relatório pronto antes do café'
          }
        ]
      }}
      socialLinks={[
        { label: 'LinkedIn', href: CONTATO.linkedin },
        { label: 'WhatsApp', href: `https://wa.me/${CONTATO.whatsapp}` },
        { label: 'E-mail', href: `mailto:${CONTATO.email}` }
      ]}
    />
  )
}
