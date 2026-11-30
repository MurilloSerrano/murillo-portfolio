import Image from 'next/image'
import { ArrowUpRight, Linkedin, Mail, MapPin, MessageCircle } from 'lucide-react'
import Reveal from '@/components/reveal'
import { CONTATO, HABILIDADES, NUMEROS, PROJETOS, SERVICOS, TRAJETORIA } from '@/lib/conteudo'

const wrap = 'mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10'

function Titulo({ children, claro = false }: { children: React.ReactNode; claro?: boolean }) {
  return (
    <h2
      className={`font-display text-[clamp(3rem,11vw,9.5rem)] leading-[0.85] font-black tracking-[-0.03em] uppercase ${
        claro ? 'text-white' : 'text-ink'
      }`}
    >
      {children}
    </h2>
  )
}

function Etiqueta({ children, claro = false }: { children: React.ReactNode; claro?: boolean }) {
  return (
    <p className={`text-[11px] font-semibold tracking-[0.22em] uppercase ${claro ? 'text-white/60' : 'text-muted'}`}>
      {children}
    </p>
  )
}

export function Sobre() {
  return (
    <section id='sobre' className='scroll-mt-6 bg-page py-24 sm:py-32'>
      <div className={wrap}>
        <Reveal>
          <Etiqueta>01 · Sobre mim</Etiqueta>
          <div className='mt-4'>
            <Titulo>
              Sobre <span className='text-navy'>mim</span>
            </Titulo>
          </div>
        </Reveal>

        <div className='mt-14 grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16'>
          <Reveal className='relative'>
            <div className='relative aspect-[4/5] overflow-hidden rounded-2xl bg-navy-deep'>
              <Image
                src='/murillo-foto.webp'
                alt='Retrato de Murillo Serrano'
                fill
                sizes='(min-width: 1024px) 40vw, 100vw'
                className='object-cover'
              />
              <div className='absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-deep/90 to-transparent p-6 pt-24'>
                <p className='font-display text-2xl font-black tracking-tight text-white uppercase'>Murillo Serrano</p>
                <p className='mt-1 text-[11px] font-semibold tracking-[0.2em] text-white/70 uppercase'>
                  Software · Automação · IA
                </p>
              </div>
            </div>
          </Reveal>

          <div className='flex flex-col justify-between gap-12'>
            <Reveal delay={0.1}>
              <p className='text-[clamp(1.35rem,2.4vw,2rem)] leading-snug font-medium text-ink'>
                Sou o Murillo, estudante de Engenharia de Software na FIAP e técnico em Mecatrônica pelo SENAI. Hoje
                trabalho com <span className='text-navy'>automações e inteligência artificial</span> em uma agência de
                marketing digital.
              </p>
              <p className='mt-6 max-w-2xl text-lg leading-relaxed font-light text-muted'>
                Gosto de pegar um processo manual e fazer ele rodar sozinho. Junto programação, dados e IA generativa
                para resolver problemas de verdade, do sensor no rio ao fluxo de atendimento no CRM. Sou proativo, aprendo
                rápido e estou sempre estudando a próxima ferramenta.
              </p>

              <ul className='mt-8 flex flex-wrap gap-2'>
                {HABILIDADES.map(h => (
                  <li
                    key={h}
                    className='rounded-full border border-ink/15 bg-white px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-navy hover:bg-navy hover:text-white'
                  >
                    {h}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.2}>
              <dl className='grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-ink/10 bg-ink/10'>
                {NUMEROS.map(n => (
                  <div key={n.legenda} className='bg-white p-5 sm:p-7'>
                    <dt className='sr-only'>{n.legenda}</dt>
                    <dd>
                      <span className='font-display block text-[clamp(1.6rem,3.4vw,2.75rem)] leading-none font-black tracking-tight text-navy'>
                        {n.valor}
                      </span>
                      <span className='mt-3 block text-[11px] leading-relaxed font-semibold tracking-[0.14em] text-muted uppercase'>
                        {n.legenda}
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Servicos() {
  return (
    <section id='servicos' className='relative overflow-hidden rounded-t-[2rem] bg-navy-deep py-24 text-white sm:rounded-t-[3rem] sm:py-32'>
      <div
        aria-hidden
        className='pointer-events-none absolute -top-40 -right-40 h-[36rem] w-[36rem] rounded-full bg-navy-soft/25 blur-[120px]'
      />
      <div className={`${wrap} relative`}>
        <Reveal>
          <Etiqueta claro>02 · O que eu faço</Etiqueta>
          <div className='mt-4'>
            <Titulo claro>Serviços</Titulo>
          </div>
        </Reveal>

        <ol className='mt-16 grid border-t border-white/15 md:grid-cols-2 md:gap-x-12'>
          {SERVICOS.map((s, i) => (
            <li key={s.titulo} className='border-b border-white/15'>
              <Reveal delay={(i % 2) * 0.08}>
                <div className='group flex gap-6 py-8 sm:gap-8'>
                  <span className='font-display text-4xl leading-none font-black text-white/25 transition-colors group-hover:text-white sm:text-5xl'>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className='text-sm font-semibold tracking-[0.18em] uppercase'>{s.titulo}</h3>
                    <p className='mt-2 max-w-md leading-relaxed font-light text-white/65'>{s.texto}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function Projetos() {
  return (
    <section id='projetos' className='-mt-8 rounded-t-[2rem] bg-page py-24 sm:-mt-12 sm:rounded-t-[3rem] sm:py-32 relative'>
      <div className={wrap}>
        <Reveal>
          <Etiqueta>03 · Trabalhos</Etiqueta>
          <div className='mt-4 flex flex-wrap items-end justify-between gap-6'>
            <Titulo>Projetos</Titulo>
            <p className='max-w-sm text-muted'>Projetos reais, do sensor ao painel e às automações que rodam todo dia.</p>
          </div>
        </Reveal>

        <div className='mt-16 grid gap-6 md:grid-cols-2'>
          {PROJETOS.map((p, i) => (
            <Reveal key={p.codigo} delay={i * 0.1} className={i === 0 ? 'md:col-span-2' : ''}>
              <article
                className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-ink/10 bg-white transition-shadow hover:shadow-[0_30px_60px_-30px_rgb(11_42_91/0.45)] ${
                  i === 0 ? 'lg:grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]' : ''
                }`}
              >
                {p.imagem ? (
                  <div className='relative aspect-[4/3] overflow-hidden bg-navy-deep lg:aspect-auto lg:min-h-[420px]'>
                    <div className='absolute inset-x-0 top-0 z-10 flex items-center gap-1.5 bg-ink px-4 py-2.5'>
                      <span className='h-2.5 w-2.5 rounded-full bg-white/25' />
                      <span className='h-2.5 w-2.5 rounded-full bg-white/25' />
                      <span className='h-2.5 w-2.5 rounded-full bg-white/25' />
                      <span className='ml-3 truncate font-mono text-[11px] text-white/60'>{p.link?.rotulo}</span>
                    </div>
                    <Image
                      src={p.imagem}
                      alt={`Tela do ${p.nome}`}
                      fill
                      sizes='(min-width: 1024px) 60vw, 100vw'
                      className='object-cover object-left-top pt-9 transition-transform duration-700 group-hover:scale-[1.03]'
                    />
                  </div>
                ) : (
                  <div className='relative flex h-44 items-end overflow-hidden bg-navy p-6'>
                    <span
                      aria-hidden
                      className='font-display absolute -right-4 -bottom-10 text-[9rem] leading-none font-black text-white/10'
                    >
                      {p.codigo}
                    </span>
                    <p className='font-mono text-xs tracking-wider text-white/70 uppercase'>{p.tecnologias.join(' · ')}</p>
                  </div>
                )}

                <div className='flex flex-1 flex-col p-6 sm:p-8'>
                  <div className='flex flex-wrap items-center gap-2 text-[10px] font-semibold tracking-[0.18em] uppercase'>
                    <span className='rounded-full bg-ink px-3 py-1 text-white'>{p.categoria}</span>
                    <span className='text-muted'>{p.codigo}</span>
                    <span className='ml-auto flex items-center gap-1.5 text-navy'>
                      <span className='h-1.5 w-1.5 rounded-full bg-navy' />
                      {p.status}
                    </span>
                  </div>
                  <h3 className='font-display mt-6 text-3xl font-black tracking-tight uppercase sm:text-4xl'>{p.nome}</h3>
                  <p className='mt-1 text-[11px] font-semibold tracking-[0.16em] text-muted uppercase'>{p.papel}</p>
                  <p className='mt-5 leading-relaxed text-ink/80'>{p.descricao}</p>

                  <ul className='mt-6 space-y-2'>
                    {p.destaques.map(d => (
                      <li key={d} className='flex items-center gap-3 text-sm font-medium'>
                        <span className='h-px w-5 bg-navy' />
                        {d}
                      </li>
                    ))}
                  </ul>

                  <div className='mt-auto flex flex-wrap items-center gap-2 pt-8'>
                    {p.tecnologias.map(t => (
                      <span key={t} className='rounded-md bg-ice px-2.5 py-1 font-mono text-[11px] text-navy'>
                        {t}
                      </span>
                    ))}
                    {p.link && (
                      <a
                        href={p.link.href}
                        target='_blank'
                        rel='noreferrer'
                        className='ml-auto inline-flex items-center gap-2 rounded-full bg-navy py-2 pr-2 pl-4 text-xs font-semibold tracking-[0.12em] text-white uppercase transition-colors hover:bg-ink'
                      >
                        Ver no ar
                        <span className='grid h-6 w-6 place-items-center rounded-full bg-white text-navy'>
                          <ArrowUpRight className='h-3.5 w-3.5' />
                        </span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Trajetoria() {
  return (
    <section id='trajetoria' className='bg-page pb-24 sm:pb-32'>
      <div className={wrap}>
        <Reveal>
          <Etiqueta>04 · Experiência e formação</Etiqueta>
          <div className='mt-4'>
            <Titulo>
              Traje<span className='text-navy'>tória</span>
            </Titulo>
          </div>
        </Reveal>

        <ol className='mt-16 grid gap-6 md:grid-cols-3'>
          {TRAJETORIA.map((t, i) => (
            <li key={t.titulo}>
              <Reveal delay={i * 0.1} className='h-full'>
                <div className='relative h-full rounded-2xl border border-ink/10 bg-white p-7'>
                  <span className='font-display absolute top-6 right-7 text-5xl leading-none font-black text-ice'>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <p className='text-[11px] font-semibold tracking-[0.18em] text-navy uppercase'>{t.periodo}</p>
                  <h3 className='mt-8 text-xl leading-tight font-bold'>{t.titulo}</h3>
                  <p className='mt-1 text-sm font-semibold text-muted'>{t.lugar}</p>
                  <p className='mt-4 leading-relaxed font-light text-ink/75'>{t.texto}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function Contato() {
  const canais = [
    { icone: Mail, rotulo: 'E-mail', valor: CONTATO.email, href: `mailto:${CONTATO.email}` },
    { icone: MessageCircle, rotulo: 'WhatsApp', valor: CONTATO.whatsappLabel, href: `https://wa.me/${CONTATO.whatsapp}` },
    { icone: Linkedin, rotulo: 'LinkedIn', valor: CONTATO.linkedinLabel, href: CONTATO.linkedin }
  ]

  return (
    <section id='contato' className='bg-ink py-24 text-white sm:py-32'>
      <div className={wrap}>
        <Reveal>
          <Etiqueta claro>05 · Contato</Etiqueta>
          <div className='mt-4'>
            <Titulo claro>
              Bora <span className='text-navy-soft'>conversar</span>
            </Titulo>
          </div>
          <p className='mt-8 max-w-xl text-lg leading-relaxed font-light text-white/70'>
            Tem uma vaga, um projeto ou um processo que precisa rodar sozinho? Me chama e eu te respondo com o que dá
            para fazer.
          </p>
          <a
            href={`https://wa.me/${CONTATO.whatsapp}`}
            target='_blank'
            rel='noreferrer'
            className='group mt-10 inline-flex items-center gap-4 rounded-full bg-white py-2 pr-2 pl-7 text-sm font-semibold tracking-[0.14em] text-ink uppercase transition-colors hover:bg-navy-soft hover:text-white'
          >
            Chamar no WhatsApp
            <span className='grid h-10 w-10 place-items-center rounded-full bg-navy text-white transition-transform group-hover:rotate-45'>
              <ArrowUpRight className='h-4 w-4' />
            </span>
          </a>
        </Reveal>

        <div className='mt-20 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-3'>
          {canais.map(c => (
            <a
              key={c.rotulo}
              href={c.href}
              target={c.href.startsWith('mailto') ? undefined : '_blank'}
              rel='noreferrer'
              className='group flex items-center gap-4 bg-ink p-6 transition-colors hover:bg-navy-deep sm:p-8'
            >
              <span className='grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/15 text-white/80 group-hover:border-navy-soft group-hover:text-white'>
                <c.icone className='h-5 w-5' />
              </span>
              <span className='min-w-0'>
                <span className='block text-[11px] font-semibold tracking-[0.2em] text-white/50 uppercase'>{c.rotulo}</span>
                <span className='mt-1 block truncate font-medium'>{c.valor}</span>
              </span>
              <ArrowUpRight className='ml-auto h-4 w-4 shrink-0 text-white/40 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white' />
            </a>
          ))}
        </div>

        <footer className='mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-8 text-sm text-white/50'>
          <p className='flex items-center gap-2'>
            <MapPin className='h-4 w-4' />
            Murillo Serrano, {CONTATO.cidade}
          </p>
          <p>Feito por mim.</p>
        </footer>
      </div>
    </section>
  )
}
