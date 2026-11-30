# Murillo Serrano | Portfólio

Portfólio profissional de **Murillo Serrano**, estudante de Engenharia de Software na FIAP e técnico em Mecatrônica pelo SENAI. O site apresenta minha trajetória, meus serviços e meus projetos de automação, IA, desenvolvimento web e IoT.

**Acesse:** [murillo-serrano.vercel.app](https://murillo-serrano.vercel.app/)

## Tecnologias

| Tecnologia | Uso no projeto |
| --- | --- |
| [Next.js 15](https://nextjs.org/) (App Router) | Framework e geração da página estática |
| [React 19](https://react.dev/) | Interface em componentes |
| [TypeScript](https://www.typescriptlang.org/) | Tipagem estática |
| [Tailwind CSS 4](https://tailwindcss.com/) | Estilos e layout responsivo |
| [Motion](https://motion.dev/) | Animações e interações |
| [Lucide](https://lucide.dev/) | Ícones |
| [ESLint](https://eslint.org/) | Qualidade do código |
| [Vercel](https://vercel.com/) | Hospedagem |

## Funcionalidades

- Abertura animada com o nome desenhado em contorno
- Hero com efeito de holofote, profundidade e cursor personalizado
- Painel "Automação ao vivo", que simula fluxos passo a passo
- Carrossel de livros 3D com os projetos e áreas em destaque
- Seções Sobre, Serviços, Projetos, Trajetória e Contato
- Animações ao rolar a página
- Layout responsivo para celular, tablet e computador
- Textos das seções centralizados em um único arquivo

## Como executar localmente

Pré-requisitos: [Git](https://git-scm.com/), [Node.js](https://nodejs.org/) 20.9 ou superior e npm.

1. Clone o repositório usando o endereço do botão **Code**, no topo desta página.

2. Entre na pasta e instale as dependências:

   ```bash
   cd murillo-portfolio
   npm ci
   ```

3. Inicie o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```

4. Abra [http://localhost:3000](http://localhost:3000).

O projeto não precisa de variáveis de ambiente.

### Comandos disponíveis

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera a versão de produção |
| `npm run start` | Executa a versão de produção |
| `npm run lint` | Verifica o código com o ESLint |

## Estrutura

```text
app/                 Página, layout e estilos globais
components/          Hero, seções e animação de entrada
  ui/                Componente visual do hero
lib/conteudo.ts      Textos e dados das seções
public/              Imagens
```

## Contato

- [LinkedIn](https://www.linkedin.com/in/murillo-serrano-9281623ab)
- [Portfólio](https://murillo-serrano.vercel.app/)
