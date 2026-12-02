'use client'

import { Suspense, lazy, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowRightIcon } from 'lucide-react'

const IdCard3D = lazy(() => import('./id-card-3d'))

const cn = (...classes: Array<string | false | null | undefined>) => classes.filter(Boolean).join(' ')

const focusRing =
  'focus-visible:ring-ring/60 focus-visible:border-ring outline-none focus-visible:ring-[3px]'

const GreetingWord = ({ greetings, intervalMs = 2200 }: { greetings: string[]; intervalMs?: number }) => {
  const [index, setIndex] = useState(0)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (reduceMotion || greetings.length < 2) return
    const timer = setInterval(() => setIndex(prev => (prev + 1) % greetings.length), intervalMs)
    return () => clearInterval(timer)
  }, [greetings.length, intervalMs, reduceMotion])

  return (
    <>
      <span className='sr-only'>{greetings[0]}</span>
      <span aria-hidden='true' className='inline-grid overflow-hidden py-1.5 align-bottom leading-[1.2]'>
        {greetings.map(word => (
          <span key={word} className='invisible col-start-1 row-start-1 whitespace-nowrap'>
            {word}
          </span>
        ))}

        <AnimatePresence mode='popLayout' initial={false}>
          <motion.span
            key={greetings[index]}
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            exit={{ y: '-100%', opacity: 0 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            className='col-start-1 row-start-1 inline-block whitespace-nowrap'
          >
            {greetings[index]}
          </motion.span>
        </AnimatePresence>
      </span>
    </>
  )
}

const MARQUEE_REPEAT = 4
const MARQUEE_GAP_REM = 2

const LogoMarquee = ({ logos, durationSeconds = 25 }: { logos: BrandLogo[]; durationSeconds?: number }) => (
  <div
    className='group flex overflow-hidden p-3'
    style={{ gap: `${MARQUEE_GAP_REM}rem` }}
    role='group'
    aria-label='Technology stack'
  >
    <style>{`@keyframes hero-section-44-marquee{from{transform:translateX(0)}to{transform:translateX(calc(-100% - ${MARQUEE_GAP_REM}rem))}}@media (prefers-reduced-motion:reduce){.hero-section-44-marquee{animation:none!important}}`}</style>
    {Array.from({ length: MARQUEE_REPEAT }, (_, copy) => (
      <div
        key={copy}
        aria-hidden={copy > 0 || undefined}
        className='hero-section-44-marquee flex shrink-0 justify-around group-hover:[animation-play-state:paused]'
        style={{
          gap: `${MARQUEE_GAP_REM}rem`,
          animation: `hero-section-44-marquee ${durationSeconds}s linear infinite`,
        }}
      >
        {logos.map((logo, index) => (
          <div key={`${logo.image}-${index}`} className='bg-muted flex size-16 shrink-0 items-center justify-center rounded-md'>
            <img
              src={logo.image}
              alt={copy === 0 ? logo.name : ''}
              loading='lazy'
              className='size-10 object-contain grayscale'
            />
          </div>
        ))}
      </div>
    ))}
  </div>
)

export type BrandLogo = {
  image: string
  name: string
}

export type ActionLink = {
  label: string
  href: string
}

export type HeroSection44Props = {
  greetings?: string[]
  name?: string
  role?: string
  description?: ReactNode
  availabilityLabel?: string
  profileImage?: string
  downloadAction?: ActionLink
  connectAction?: ActionLink
  brandLogos?: BrandLogo[]
  className?: string
}

export const HeroSection44 = ({
  greetings = ['Hello', 'नमस्ते', '你好', 'Ciao'],
  name = 'Prabhanjan',
  role = 'Cybersecurity & AI Engineer',
  description = '',
  availabilityLabel = 'Available',
  profileImage = '/images/profile.jpg',
  downloadAction = { label: 'Download CV', href: '#' },
  connectAction = { label: "Let's connect", href: '#' },
  brandLogos = [],
  className,
}: HeroSection44Props) => {
  const [isDesktop, setIsDesktop] = useState(() => (typeof window !== 'undefined' ? window.innerWidth >= 1024 : false))

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const onChange = () => setIsDesktop(mq.matches)
    onChange()
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return (
    <section className={cn('bg-background text-foreground overflow-x-clip lg:relative', className)}>
      <div className='max-sm:pt-6 max-sm:pb-8 sm:py-16 lg:pt-32 lg:pb-24'>
        <div className='mx-auto max-w-6xl px-4 sm:px-6 lg:px-8'>
          <div className='space-y-5 sm:space-y-6 lg:max-w-xl'>
            <span className='bg-card text-primary border-border inline-flex h-6.5 w-fit items-center gap-1 rounded-full border px-2.5 text-xs font-medium'>
              <span className='relative inline-flex size-1.5' aria-hidden='true'>
                <span className='bg-primary/40 absolute -inset-0.5 rounded-full opacity-75 motion-safe:animate-[ping_1.8s_cubic-bezier(0,0,0.2,1)_infinite]' />
                <span className='bg-primary relative inline-flex size-1.5 rounded-full' />
              </span>
              {availabilityLabel}
            </span>

            <h1 className='mb-2 text-3xl font-semibold tracking-tight sm:text-5xl lg:text-[54px] lg:leading-[1.15] lg:font-bold'>
              <span className='block'>
                <GreetingWord greetings={greetings} />
              </span>
              <span className='block sm:whitespace-nowrap'>I am {name} 👋🏻</span>
            </h1>

            <p className='text-muted-foreground text-lg font-medium sm:text-2xl lg:text-3xl'>{role}</p>

            <p className='text-muted-foreground mb-6 max-w-2xl text-sm sm:mb-8 sm:text-base'>{description}</p>

            <div className='flex flex-wrap items-center gap-2.5 pt-1 sm:pt-2'>
              <a
                href={downloadAction.href}
                target={downloadAction.href.endsWith('.pdf') ? '_blank' : undefined}
                rel={downloadAction.href.endsWith('.pdf') ? 'noreferrer' : undefined}
                className={cn(
                  'border-border bg-background hover:bg-muted inline-flex h-11 items-center justify-center rounded-full border px-4 text-base font-medium whitespace-nowrap transition-colors',
                  focusRing
                )}
              >
                {downloadAction.label}
              </a>

              <a
                href={connectAction.href}
                className={cn(
                  'border-border bg-card group inline-flex h-11 items-center justify-center gap-2.5 rounded-full border pr-4 pl-4 text-base font-medium whitespace-nowrap shadow-sm transition-[padding] duration-300 hover:pl-2 focus-visible:pl-2',
                  focusRing
                )}
              >
                <span className='bg-primary relative flex size-2.5 items-center justify-center overflow-hidden rounded-full transition-all duration-300 group-hover:size-6.5 group-focus-visible:size-6.5'>
                  <ArrowRightIcon
                    aria-hidden='true'
                    className='text-primary-foreground absolute size-4.5 -translate-x-3 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100'
                  />
                </span>
                {connectAction.label}
              </a>
            </div>
          </div>
        </div>
      </div>

      {isDesktop && (
        <Suspense fallback={null}>
          <IdCard3D
            frontImage={profileImage}
            className='mx-auto mt-8 aspect-4/5 w-full max-w-80 lg:absolute lg:-top-31 lg:right-0 lg:left-0 lg:z-10 lg:mt-0 lg:aspect-auto lg:h-182 lg:max-w-none'
          />
        </Suspense>
      )}

      {brandLogos.length > 0 && (
        <div className='relative mx-auto mt-10 mb-10 w-full max-w-6xl'>
          <div className='from-background pointer-events-none absolute inset-y-0 left-0 z-1 w-16 bg-linear-to-r to-transparent sm:w-35' />
          <div className='from-background pointer-events-none absolute inset-y-0 right-0 z-1 w-16 bg-linear-to-l to-transparent sm:w-35' />
          <div className='mx-auto w-full max-w-6xl overflow-hidden'>
            <LogoMarquee logos={brandLogos} />
          </div>
        </div>
      )}
    </section>
  )
}

export default HeroSection44
