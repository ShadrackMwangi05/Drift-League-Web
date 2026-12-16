import { useEffect, useRef, useState, type CSSProperties, type FormEvent, type ReactNode } from 'react'
import { createBrowserRouter, Link, NavLink, Outlet, RouterProvider, useLocation } from 'react-router'
import { contacts, eras, heroVideo, photo, type Era } from './league'
import { Comparison, EnginePlayer, useEngineAudio } from './CarTools'
import TrackMap from './TrackMap'

const wrap = 'mx-auto w-full max-w-[1536px] px-5 sm:px-9 lg:px-[5.1%]'
const kicker = 'font-mono text-sm font-bold uppercase tracking-[.18em]'
const display = 'font-display font-black uppercase italic leading-[.86]'
const panel = 'border border-white/15 bg-asphalt'
const navigation = [['/', 'Home'], ...eras.map(era => [`/${era.slug}`, era.name]), ['/about', 'About']]

function Icon({ name, className = 'size-5' }: { name: string; className?: string }) {
  const paths: Record<string, string> = { right: 'M3 12h17m-6-6 6 6-6 6', up: 'M5 19 19 5M6 5h13v13', down: 'M12 4v16m-6-6 6 6 6-6', left: 'M21 12H4m6-6-6 6 6 6', close: 'm5 5 14 14M19 5 5 19', menu: 'M3 6h18M3 12h18M3 18h18', pause: 'M9 5v14m6-14v14', play: 'm8 5 12 7-12 7z' }
  return <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d={paths[name]} /></svg>
}

function Logo() {
  return <Link to="/" aria-label="Stick It Smoke It home" className="inline-flex min-h-11 shrink-0 items-center gap-2.5">
    <svg aria-hidden="true" viewBox="0 0 46 36" className="h-8 w-10"><path fill="#ff1478" d="M13 3h13L13 33H0zm18 0h13L31 33H18z"/><path fill="#f4f4f6" d="M8 23h32l-2 4H6z"/></svg>
    <span className="font-display text-[23px] leading-[.77] font-black italic uppercase">Stick It<span className="mt-0.5 block text-hot">Smoke It</span></span>
  </Link>
}

function Button({ to, children, kind = 'hot', arrow = 'right' }: { to: string; children: ReactNode; kind?: 'hot' | 'outline' | 'ice'; arrow?: string }) {
  return <Link to={to} className={`group inline-flex min-h-12 items-center justify-center gap-4 border px-5 font-display text-lg font-extrabold uppercase tracking-[.075em] transition-colors sm:px-6 ${kind === 'outline' ? 'border-white/40 bg-night/30 text-smoke hover:border-ice hover:text-ice' : kind === 'ice' ? 'border-ice bg-ice text-night hover:bg-smoke' : 'border-hot bg-hot text-night hover:border-smoke hover:bg-smoke'}`}>{children}<Icon name={arrow} className="size-[17px] transition-transform group-hover:translate-x-0.5" /></Link>
}

function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  useEffect(() => { setOpen(false) }, [location.key])
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
  const links = navigation.map(([to, label]) => <NavLink key={to} to={to} end onClick={() => setOpen(false)} className={({ isActive }) => `flex min-h-11 items-center border-b-2 px-1 font-display text-[17px] font-bold uppercase tracking-[.065em] transition-colors hover:text-hot ${isActive ? 'border-hot text-hot' : 'border-transparent text-smoke'}`}>{label}</NavLink>)
  return <header className={`fixed inset-x-0 top-0 z-30 border-b border-white/15 transition-colors ${scrolled || open ? 'bg-night/98' : 'bg-night/45'}`}>
    <div className={`${wrap} flex h-[68px] items-center justify-between gap-5 lg:h-[76px]`}>
      <Logo />
      <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex xl:gap-8">{links}</nav>
      <div className="hidden lg:block"><Button to="/about#registration" arrow="up">Register now</Button></div>
      <button className="grid size-11 place-items-center border border-white/30 lg:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}><Icon name={open ? 'close' : 'menu'} /></button>
    </div>
    {open && <nav id="mobile-nav" aria-label="Mobile navigation" className={`${wrap} flex flex-col gap-2 border-t border-white/15 pb-6 pt-3 lg:hidden`}>{links}<div className="mt-2"><Button to="/about#registration" arrow="up">Register now</Button></div></nav>}
  </header>
}

function Photo({ src, alt, className = '', eager = false }: { src: string; alt: string; className?: string; eager?: boolean }) {
  const [failed, setFailed] = useState(false)
  return failed ? <div role="img" aria-label={`${alt} — image unavailable`} className={`${className} grid place-items-center bg-[repeating-linear-gradient(135deg,#151722_0_14px,#212432_14px_16px)] p-4 text-center font-mono text-sm text-smoke`}>Image unavailable</div> :
    <img src={src} alt={alt} className={className} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} decoding="async" onError={() => setFailed(true)} />
}

function ContactLinks() {
  return <ul className="grid gap-2">
    {Object.entries(contacts).map(([key, { label, value }]) => <li key={key} className="text-sm text-muted">
      {value ? <a className="inline-flex min-h-11 items-center gap-2 hover:text-ice" href={key === 'email' ? `mailto:${value}` : key === 'phone' ? `tel:${value}` : value}>{label}: {key === 'email' || key === 'phone' ? value : 'Visit profile'} <Icon name="up" className="size-4" /></a> : <span>{label}: <span className="text-smoke">To be announced</span></span>}
    </li>)}
  </ul>
}

function Footer() {
  return <footer className="border-t border-white/15 bg-night">
    <div className={`${wrap} grid gap-9 py-12 sm:grid-cols-3`}>
      <div><Logo /><p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">One league. Three generations. Unlimited smoke.</p></div>
      <div><p className={`${kicker} mb-2 text-ice`}>Explore</p><div className="grid justify-items-start">{navigation.map(([to, label]) => <Link key={to} to={to} className="inline-flex min-h-11 items-center text-sm text-smoke hover:text-hot">{label}</Link>)}</div></div>
      <div><p className={`${kicker} mb-4 text-ice`}>Get in touch</p><ContactLinks /></div>
    </div>
    <div className="border-t border-white/15"><div className={`${wrap} flex flex-wrap justify-between gap-3 py-5 font-mono text-sm text-muted`}><span>© {new Date().getFullYear()} Stick It Smoke It</span><span>Closed-course motorsport</span></div></div>
  </footer>
}

function Root() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    const title = navigation.find(([to]) => to === pathname)?.[1]
    document.title = pathname === '/' ? 'STICK IT SMOKE IT — Drift Competition League' : `${title ?? 'Page not found'} — STICK IT SMOKE IT`
    if (hash) {
      const target = document.getElementById(hash.slice(1))
      target?.focus({ preventScroll: true })
      target?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
      document.getElementById('main')?.focus({ preventScroll: true })
    }
  }, [pathname, hash])
  return <><a href="#main" className="fixed left-4 top-3 z-50 -translate-y-30 bg-ice p-3 text-night focus:translate-y-0">Skip to content</a><Header /><main id="main" tabIndex={-1} className="scroll-mt-20 outline-none" key={pathname}><Outlet /></main><Footer /></>
}

function Hero() {
  const [paused, setPaused] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [videoReady, setVideoReady] = useState(false)
  const video = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    const update = (event: MediaQueryListEvent) => setPaused(event.matches)
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])
  useEffect(() => {
    if (paused) video.current?.pause()
    else void video.current?.play().catch(() => setVideoReady(false))
  }, [paused])
  return <section className="relative isolate flex min-h-[min(800px,100svh)] flex-col justify-between overflow-hidden border-b border-hot/55 bg-night pt-[68px] sm:min-h-[max(690px,89svh)] lg:pt-[76px]">
    <div className="absolute inset-0 -z-20 overflow-hidden">
      <div className={`h-full w-full origin-[68%_53%] motion-safe:animate-[hero-zoom_18s_ease-in-out_infinite] ${paused || videoReady ? '[animation-play-state:paused]' : ''}`}>
        <Photo src="/media/silvia-hero.webp" alt="White Nissan Silvia S13 on a neon-lit night circuit" eager className="h-full w-full object-cover object-[68%_center] sm:object-[center_60%]" />
      </div>
      {heroVideo && <video ref={video} src={heroVideo} autoPlay={!paused} muted loop playsInline preload={paused ? 'none' : 'metadata'} onPlaying={() => setVideoReady(true)} onError={() => setVideoReady(false)} aria-hidden="true" className={`absolute inset-0 h-full w-full object-cover transition-opacity ${videoReady ? 'opacity-100' : 'opacity-0'}`} />}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,#080910f5_0%,#080910dc_24%,#08091048_57%,#08091009_100%)] max-sm:bg-[linear-gradient(90deg,#080910e8,#08091060)]" />
      <div className="absolute inset-0 bg-[linear-gradient(0deg,#080910_0%,transparent_27%,transparent_80%,#08091075_100%)]" />
    </div>
    <div className={`${wrap} relative flex flex-1 items-center py-12 sm:py-16`}>
      <div className="relative animate-[arrive_.65s_ease-out_both]">
        <div className={`${kicker} mb-6 flex items-center gap-3 text-ice`}><span className="h-px w-7 bg-ice" /> International Drift League</div>
        <h1 className={`${display} ml-[-.055em] text-[clamp(5rem,10.4vw,10.8rem)] leading-[.76]`}><span className="block">Stick It.</span><span className="mt-[.095em] block text-hot drop-shadow-[0_0_22px_#ff14783b]">Smoke It.</span></h1>
        <p className="mt-7 font-display text-[clamp(1.45rem,2.45vw,2.35rem)] leading-tight font-bold italic">Where Legends Slide. Where Legends Are Made.</p>
        <p className="mt-2.5 text-sm font-medium text-muted sm:text-base">One League. Three Generations. Unlimited Smoke.</p>
        <div className="mt-7 flex flex-wrap gap-3 sm:gap-4"><Button to="/#eras" kind="ice">Explore the league</Button><Button to="/about#registration" kind="outline" arrow="up">Register now</Button></div>
      </div>
      <div className="absolute right-[2.5%] top-[34%] hidden items-center gap-4 font-mono text-xs tracking-[.18em] text-ice [writing-mode:vertical-rl] xl:flex"><span className="h-12 w-px bg-ice/60" /> TRACK CAM / 01</div>
    </div>
    <div className={`${wrap} flex items-center justify-between gap-3 pb-5 sm:pb-6`}>
      <Link to="/#eras" className="group inline-flex min-h-11 items-center gap-3 font-mono text-sm uppercase tracking-widest text-muted hover:text-ice"><span className="grid size-11 place-items-center border border-white/30 text-ice group-hover:border-ice"><Icon name="down" className="size-4" /></span><span className="hidden sm:inline">Scroll to explore</span><span className="sr-only sm:hidden">Explore the eras</span></Link>
      <div className="flex items-center gap-3"><span className="hidden text-right font-mono text-xs text-muted sm:block"><span className="block text-ice">01 / FEATURED MACHINE</span>NISSAN SILVIA S13</span><button type="button" onClick={() => setPaused(!paused)} aria-label={`${paused ? 'Play' : 'Pause'} hero ${videoReady ? 'video' : 'zoom'}`} className={`grid size-11 place-items-center border border-white/35 bg-night/60 text-smoke hover:border-ice hover:text-ice ${heroVideo ? '' : 'motion-reduce:hidden'}`}><Icon name={paused ? 'play' : 'pause'} className="size-4" /></button></div>
    </div>
  </section>
}

function Home() {
  return <>
    <Hero />
    <div className="border-b border-white/15 bg-[#10111a]">
      <div className={`${wrap} grid grid-cols-3 py-3 text-center font-display text-[15px] font-extrabold italic uppercase tracking-[.09em] sm:text-xl`}>
        {eras.map(era => <Link key={era.id} to={`/${era.slug}`} className="flex min-h-11 items-center justify-center gap-2 border-r border-white/15 px-1 last:border-0 hover:text-ice"><span className="hidden font-mono text-sm not-italic sm:inline" style={{ color: era.accent }}>// {era.number}</span>{era.name}</Link>)}
      </div>
    </div>
    <section id="eras" tabIndex={-1} className={`${wrap} scroll-mt-24 py-16 outline-none sm:py-24`}>
      <p className={`${kicker} text-ice`}>// The league lineup</p>
      <div className="mb-9 mt-4 flex flex-wrap items-end justify-between gap-4"><h2 className={`${display} text-6xl sm:text-8xl`}>Choose your <span className="text-hot">era.</span></h2><p className="max-w-xs text-sm leading-relaxed text-muted">From the original Japanese icons to today’s competition builds. Pick a generation and meet the machines.</p></div>
      <div className="grid gap-5 lg:grid-cols-3">
        {eras.map(era => <Link to={`/${era.slug}`} key={era.id} style={{ '--era': era.accent } as CSSProperties} className="group relative isolate flex min-h-[340px] flex-col justify-end overflow-hidden border border-white/20 border-t-2 border-t-[var(--era)] p-6">
          <Photo src={photo(era)} alt={era.cars[0][0]} className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          <span className="absolute inset-0 -z-10 bg-gradient-to-t from-night via-night/76 to-night/5" />
          <span className={`${kicker} mb-3 text-[var(--era)]`}>{era.number} / {era.years}</span><h3 className={`${display} text-5xl`}>{era.name}</h3><p className="mt-3 text-sm leading-relaxed text-smoke">{era.subtitle}</p>
          <span className="mt-5 inline-flex items-center gap-2 font-display text-lg font-bold uppercase tracking-wider text-[var(--era)]">Explore era <Icon name="up" className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></span>
        </Link>)}
      </div>
    </section>
    <TrackMap />
    <JoinBanner />
  </>
}

function JoinBanner() {
  return <section className="border-y border-hot/40 bg-[repeating-linear-gradient(120deg,#151722_0_22px,#1a1c29_22px_23px)]"><div className={`${wrap} flex flex-wrap items-center justify-between gap-6 py-11`}><div><p className={`${kicker} mb-3 text-hot`}>// Driver registration</p><h2 className={`${display} text-5xl sm:text-6xl`}>Ready to hit the grid?</h2></div><Button to="/about#registration" arrow="up">Register your interest</Button></div></section>
}

function EraPage({ era }: { era: Era }) {
  const engineAudio = useEngineAudio()
  const [selected, setSelected] = useState(0)
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement | null>(null)
  const move = (by: number) => setSelected(current => (current + by + era.cars.length) % era.cars.length)
  const car = era.cars[selected]
  return <div style={{ '--era': era.accent } as CSSProperties}>
    <section className="relative isolate flex min-h-[470px] items-end overflow-hidden border-b-2 border-[var(--era)] pt-28 sm:min-h-[540px]">
      <Photo src={photo(era)} alt={`${era.cars[0][0]} on a drift circuit`} eager className="absolute inset-0 -z-20 h-full w-full object-cover object-[center_53%]" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#080910f7,#0809108e_52%,#08091021),linear-gradient(0deg,#080910,transparent_68%)]" />
      <div className={`${wrap} animate-[arrive_.55s_ease-out_both] pb-13 sm:pb-16`}>
        <p className={`${kicker} mb-4 text-[var(--era)]`}>// Era {era.number} / {era.years}</p>
        <h1 className={`${display} max-w-5xl text-[clamp(4.1rem,10vw,9rem)]`}>{era.name}</h1>
        <p className="mt-5 font-display text-3xl font-bold italic text-[var(--era)]">{era.subtitle}</p><p className="mt-2 max-w-lg text-base leading-relaxed text-smoke">{era.summary}</p>
      </div>
    </section>
    <section className={`${wrap} py-14 sm:py-20`}>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-3"><div><p className={`${kicker} mb-3 text-[var(--era)]`}>// The grid</p><h2 className={`${display} text-5xl sm:text-7xl`}>Meet the machines.</h2></div><span className={`${kicker} text-muted`}>{String(era.cars.length).padStart(2, '0')} featured builds</span></div>
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {era.cars.map(([name, chassis, description], index) => <article key={name} className={`${panel} flex h-full flex-col overflow-hidden transition-colors hover:border-[var(--era)]`}>
          <button onClick={event => { trigger.current = event.currentTarget; setSelected(index); dialog.current?.showModal() }} className="group flex w-full flex-col text-left focus-visible:outline-offset-[-3px]" aria-label={`Open ${name} in gallery`}>
          <div className="relative aspect-[3/2] w-full overflow-hidden"><Photo src={photo(era, index)} alt={name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" /><span className="absolute inset-0 bg-gradient-to-t from-night/90 to-transparent" /><span className="absolute bottom-4 left-5 font-mono text-sm font-bold text-[var(--era)]">{String(index + 1).padStart(2, '0')} / {chassis}</span></div>
          <div className="w-full p-5"><div className="flex items-start justify-between gap-3"><h3 className={`${display} text-3xl`}>{name}</h3><Icon name="up" className="size-5 shrink-0 text-[var(--era)]" /></div><p className="mt-3 text-sm leading-relaxed text-muted">{description}</p></div>
          </button>
          <EnginePlayer id={chassis} name={name} player={engineAudio} />
        </article>)}
      </div>
      <div className="mt-12 sm:mt-16"><Comparison era={era} /></div>
      <Link to="/#track-map" className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ice hover:underline">Explore the track and judging zones <Icon name="up" className="size-4" /></Link>
    </section>
    <dialog ref={dialog} aria-labelledby="gallery-title" onClose={() => trigger.current?.focus()} onKeyDown={event => { if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); move(event.key === 'ArrowLeft' ? -1 : 1) } }} className="fixed inset-0 m-auto max-h-[88dvh] w-[min(92vw,800px)] overflow-auto border border-white/30 bg-asphalt text-smoke backdrop:bg-black/85">
      <div className="relative"><Photo key={selected} src={photo(era, selected)} alt={car[0]} eager className="aspect-[3/2] max-h-[50dvh] w-full object-cover" /><button aria-label="Close gallery" autoFocus onClick={() => dialog.current?.close()} className="absolute top-3 right-3 grid size-11 place-items-center border border-white/40 bg-night hover:text-ice"><Icon name="close" /></button></div>
      <div className="p-5 sm:p-7"><div aria-live="polite"><p className={`${kicker} text-[var(--era)]`}>{String(selected + 1).padStart(2, '0')} / {era.cars.length} — {car[1]}</p><h2 id="gallery-title" className={`${display} mt-2 text-4xl sm:text-5xl`}>{car[0]}</h2><p className="mt-3 text-sm text-muted">{car[2]}</p></div><div className="mt-5 flex justify-between gap-3">{[-1, 1].map(by => <button key={by} onClick={() => move(by)} className="inline-flex min-h-11 items-center gap-2 border border-white/30 px-3 text-sm hover:border-ice hover:text-ice"><Icon name={by < 0 ? 'left' : 'right'} className="size-4" />{by < 0 ? 'Previous car' : 'Next car'}</button>)}</div></div>
    </dialog>
    <JoinBanner />
  </div>
}

const field = 'mt-2 min-h-12 w-full border border-white/25 bg-night px-3 py-2 text-sm text-smoke placeholder:text-muted focus:border-ice'

function Registration() {
  const [submitted, setSubmitted] = useState('')
  const confirmation = useRef<HTMLDivElement>(null)
  useEffect(() => { if (submitted) confirmation.current?.focus() }, [submitted])
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    setSubmitted(String(data.get('name')).trim())
  }
  return <section id="registration" tabIndex={-1} className="scroll-mt-24 border-t border-hot/40 bg-asphalt outline-none">
    <div className={`${wrap} grid gap-10 py-14 sm:py-20 lg:grid-cols-[.8fr_1.2fr]`}>
      <div><p className={`${kicker} mb-4 text-hot`}>// Get on the grid</p><h2 className={`${display} text-6xl sm:text-7xl`}>Driver<br /> registration.</h2><p className="mt-5 max-w-sm leading-relaxed text-muted">Tell us about yourself, your build and the era you want to compete in. This is a demonstration form; it does not send or store your details.</p><h3 className="mt-9 mb-4 font-display text-2xl font-bold uppercase">Spectator & partnership enquiries</h3><ContactLinks /></div>
      {submitted ? <div ref={confirmation} tabIndex={-1} role="status" className="self-start border border-ice/50 bg-night p-6 sm:p-8"><p className={`${kicker} text-ice`}>Demo submission successful</p><h3 className={`${display} mt-4 text-4xl`}>Thanks, {submitted}.</h3><p className="mt-4 text-muted">Your form passed validation. No registration was sent or saved.</p><button onClick={() => setSubmitted('')} className="mt-6 min-h-11 border border-white/35 px-4 text-sm hover:border-ice hover:text-ice">Start another entry</button></div> :
        <form onSubmit={submit} className="grid gap-5 border border-white/15 bg-night/60 p-5 sm:grid-cols-2 sm:p-7">
          <label className="text-sm font-semibold">Full name <span aria-hidden="true">*</span><input name="name" autoComplete="name" required pattern={'.*\\S.*'} maxLength={100} placeholder="Your full name" className={field} /></label>
          <label className="text-sm font-semibold">Email address <span aria-hidden="true">*</span><input name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@example.com" className={field} /></label>
          <label className="text-sm font-semibold">Phone number <span aria-hidden="true">*</span><input name="phone" type="tel" autoComplete="tel" required pattern={'(?=(?:\\D*\\d){7})[+0-9\\(\\).\\s\\-]{7,25}'} title="Enter at least seven digits. Spaces, +, parentheses, periods and hyphens are allowed." placeholder="Include country code" className={field} /></label>
          <label className="text-sm font-semibold">Car make and model <span aria-hidden="true">*</span><input name="car" required pattern={'.*\\S.*'} maxLength={100} placeholder="e.g. Nissan Silvia S13" className={field} /></label>
          <label className="text-sm font-semibold sm:col-span-2">Competition era <span aria-hidden="true">*</span><select name="era" required defaultValue="" className={field}><option value="" disabled>Select your era</option>{eras.map(era => <option key={era.id} value={era.id}>{era.name} ({era.years})</option>)}</select></label>
          <label className="text-sm font-semibold sm:col-span-2">Message <span className="font-normal text-muted">(optional)</span><textarea name="message" rows={4} maxLength={2000} placeholder="Tell us a little about your build or competition experience." className={field} /></label>
          <button type="submit" className="inline-flex min-h-12 items-center justify-center gap-3 bg-hot px-5 font-display text-lg font-extrabold uppercase tracking-wider text-night hover:bg-smoke sm:col-span-2 sm:justify-self-start">Register your interest <Icon name="right" className="size-4" /></button>
        </form>}
    </div>
  </section>
}

function About() {
  return <>
    <section className="relative isolate flex min-h-[480px] items-end overflow-hidden border-b border-hot/50 pt-28">
      <Photo src="/media/silvia-hero.webp" alt="White Nissan Silvia S13 at a night drift event" eager className="absolute inset-0 -z-20 h-full w-full object-cover object-[center_57%]" /><div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#080910fa,#080910b5_51%,#08091032),linear-gradient(0deg,#080910,transparent_70%)]" />
      <div className={`${wrap} animate-[arrive_.55s_ease-out_both] pb-14`}><p className={`${kicker} mb-4 text-ice`}>// About the league</p><h1 className={`${display} max-w-4xl text-[clamp(4rem,9vw,8.4rem)]`}>About Stick It<br /><span className="text-hot">Smoke It.</span></h1><p className="mt-5 max-w-lg text-base leading-relaxed text-smoke">A drift competition league for the cars, drivers and fans who keep three generations of drifting alive.</p></div>
    </section>
    <section className={`${wrap} grid gap-5 py-14 md:grid-cols-3 sm:py-20`}>
      {[['01', 'Our mission', 'Give drivers a place to compete, give fans a closer look at the machines they love, and preserve the connection between drifting’s roots and its future.'], ['02', 'How we compete', 'We put line, angle and commitment first. Drifting belongs on a closed course, where drivers can compete under controlled conditions and fans can watch safely.'], ['03', 'Three generations', 'The Old Timers bring the foundations, Iconic Era celebrates the 2000s, and Welcome to the Future puts modern competition builds on the grid.']].map(([number, title, description]) => <article key={number} className={`${panel} p-6`}><p className={`${kicker} text-ice`}>// {number}</p><h2 className={`${display} mt-4 text-4xl`}>{title}</h2><p className="mt-3 text-sm leading-relaxed text-muted">{description}</p></article>)}
    </section>
    <Registration />
  </>
}

const router = createBrowserRouter([{ Component: Root, children: [
  { index: true, Component: Home },
  ...eras.map(era => ({ path: era.slug, element: <EraPage key={era.id} era={era} /> })),
  { path: 'about', Component: About },
  { path: '*', element: <section className={`${wrap} min-h-[55vh] pt-35 pb-12`}><h1 className={`${display} mb-6 text-6xl`}>Page not found.</h1><Button to="/">Back to home</Button></section> },
] }])

export default function App() {
  return <RouterProvider router={router} />
}
