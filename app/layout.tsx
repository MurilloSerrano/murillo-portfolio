import type { Metadata } from 'next'
import { Figtree, IBM_Plex_Mono, Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ variable: '--font-inter', subsets: ['latin'], weight: ['500', '700', '800', '900'] })
const figtree = Figtree({ variable: '--font-figtree', subsets: ['latin'], weight: ['300', '400', '500', '600', '700'] })
const plexMono = IBM_Plex_Mono({ variable: '--font-plex-mono', subsets: ['latin'], weight: ['400', '500'] })

export const metadata: Metadata = {
  title: 'Murillo Serrano | Engenharia de Software, Automação e IA',
  description:
    'Portfólio de Murillo Serrano: estudante de Engenharia de Software na FIAP, técnico em Mecatrônica e criador de automações, projetos web e soluções com IA.'
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang='pt-BR'>
      <body className={`${inter.variable} ${figtree.variable} ${plexMono.variable} antialiased`}>{children}</body>
    </html>
  )
}
