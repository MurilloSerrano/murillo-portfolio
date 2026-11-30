// Todo o texto do portfólio fica aqui, para editar sem mexer no layout.

export const CONTATO = {
  email: 'murillosfcosta@gmail.com',
  whatsapp: '5511942443222',
  whatsappLabel: '(11) 94244-3222',
  linkedin: 'https://www.linkedin.com/in/murillo-serrano-9281623ab',
  linkedinLabel: 'in/murillo-serrano',
  cidade: 'Mogi das Cruzes, SP'
}

export const HABILIDADES = [
  'Automação com n8n',
  'IA generativa',
  'Python',
  'JavaScript',
  'HTML e CSS',
  'Power BI',
  'Git e GitHub',
  'CRM',
  'Meta Ads',
  'ESP32 e IoT'
]

export const NUMEROS = [
  { valor: '250h+', legenda: 'em cursos de programação, dados e IA' },
  { valor: '2 anos', legenda: 'de formação técnica em Mecatrônica no SENAI' },
  { valor: 'Avançado', legenda: 'em Power BI e ferramentas de IA generativa' },
  { valor: '2029', legenda: 'conclusão de Engenharia de Software na FIAP' }
]

export const SERVICOS = [
  {
    titulo: 'Automação com n8n',
    texto: 'Fluxos que trabalham sozinhos: configuro, acompanho e corrijo automações para tirar o trabalho repetitivo do caminho.'
  },
  {
    titulo: 'Atendimento e CRM',
    texto: 'Fluxos de atendimento conectados ao CRM, para nenhum contato se perder no meio do caminho.'
  },
  {
    titulo: 'IA no dia a dia',
    texto: 'ChatGPT, Claude e outras IAs aplicadas de verdade na rotina: texto, análise e apoio às automações.'
  },
  {
    titulo: 'Dados com Power BI',
    texto: 'Painéis claros para enxergar números, acompanhar resultados e decidir com base em dados.'
  },
  {
    titulo: 'Desenvolvimento web',
    texto: 'Interfaces em HTML, CSS e JavaScript, do protótipo ao painel publicado na web.'
  },
  {
    titulo: 'IoT e eletrônica',
    texto: 'Da mecatrônica ao código: sensores, ESP32 e dados do mundo físico chegando na tela.'
  },
  {
    titulo: 'Tráfego pago',
    texto: 'Apoio na configuração e publicação de campanhas no Gerenciador de Anúncios da Meta.'
  }
]

export interface Projeto {
  codigo: string
  status: string
  categoria: string
  nome: string
  papel: string
  descricao: string
  destaques: string[]
  tecnologias: string[]
  link?: { href: string; rotulo: string }
  imagem?: string
}

export const PROJETOS: Projeto[] = [
  {
    codigo: 'P-01',
    status: 'No ar',
    categoria: 'Painel web',
    nome: 'PrevIA Hydro',
    papel: 'Front-end do monitoramento de enchentes',
    descricao:
      'Painel que acompanha o nível de rios e córregos em tempo real: cota atual, taxa de elevação, tempo estimado até a cota crítica e alertas por ponto monitorado.',
    destaques: ['Leituras em tempo real', 'Alertas por nível de risco', 'Status de cada nó ESP32'],
    tecnologias: ['JavaScript', 'HTML', 'CSS', 'Gráficos'],
    link: { href: 'https://gs-front-web-six.vercel.app/#/', rotulo: 'gs-front-web-six.vercel.app' },
    imagem: '/previa-hydro.jpg'
  },
  {
    codigo: 'P-02',
    status: 'Projeto acadêmico',
    categoria: 'IoT',
    nome: 'Vigia',
    papel: 'Nó de monitoramento do nível da água',
    descricao:
      'O hardware por trás do PrevIA Hydro: um ESP32 com sensor ultrassônico HC-SR04 mede o nível da água e envia as leituras para identificar situações de risco e emitir alertas.',
    destaques: ['ESP32 + HC-SR04', 'Leitura contínua do nível', 'Base para alertas de enchente'],
    tecnologias: ['ESP32', 'C++', 'Sensores', 'IoT']
  },
  {
    codigo: 'P-03',
    status: 'Rodando todo dia',
    categoria: 'Automação',
    nome: 'Automações n8n',
    papel: 'Estágio em gestão de automação',
    descricao:
      'Em uma agência de marketing digital, configuro e mantenho fluxos no n8n, identifico e corrijo falhas, e monto fluxos de atendimento integrados ao CRM com apoio de IA.',
    destaques: ['Fluxos em produção', 'Correção de falhas', 'Atendimento + CRM'],
    tecnologias: ['n8n', 'CRM', 'ChatGPT', 'Claude']
  }
]

export const TRAJETORIA = [
  {
    periodo: 'Atual',
    titulo: 'Estagiário em Gestão de Automação',
    lugar: 'Agência de Marketing Digital',
    texto: 'Automações no n8n, fluxos de atendimento, CRM, IA aplicada e apoio em campanhas na Meta.'
  },
  {
    periodo: 'Até 2029',
    titulo: 'Engenharia de Software',
    lugar: 'FIAP',
    texto: 'Graduação em andamento. Cursos de Python Development (80h) e Design Thinking (40h).'
  },
  {
    periodo: 'Concluído em 2025',
    titulo: 'Técnico em Mecatrônica',
    lugar: 'SENAI',
    texto: 'Dois anos de formação técnica, mais JavaScript (60h), Lógica de Programação e Fundamentos de IA.'
  }
]
