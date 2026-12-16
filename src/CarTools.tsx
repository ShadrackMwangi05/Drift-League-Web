/// <reference types="vite/client" />
import { useEffect, useRef, useState } from 'react'
import { photo, type Era } from './league'
import { specs } from './specs'

const metrics = [
  { key: 'hp', label: 'Power', unit: 'HP', advantage: 'Higher power', direction: 1 },
  { key: 'kg', label: 'Weight', unit: 'kg', advantage: 'Lower weight', direction: -1 },
  { key: 'mm', label: 'Wheelbase', unit: 'mm', advantage: 'Longer wheelbase', direction: 1 },
] as const

const label = 'font-mono text-sm font-bold uppercase tracking-wider'
const heading = 'font-display font-black uppercase italic leading-none'
const button = 'min-h-11 border border-white/30 px-3 text-sm font-semibold transition-colors hover:border-ice hover:text-ice'

export function Comparison({ era }: { era: Era }) {
  const [picks, setPicks] = useState<[number, number]>([0, 1])
  const cars = picks.map(index => era.cars[index])
  const references = cars.map(car => specs[car[1]])
  return <section aria-labelledby="compare-title" className="border-y border-white/15 bg-asphalt/65 px-4 py-7 sm:px-7 sm:py-9">
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div><p className={`${label} mb-2 text-[var(--era)]`}>// Chassis comparison</p><h2 id="compare-title" className={`${heading} text-4xl sm:text-6xl`}>Compare the machines.</h2></div>
      <button className={button} onClick={() => setPicks([0, 1])}>Reset comparison</button>
    </div>
    <div className="grid grid-cols-2 gap-3 sm:gap-5">
      {cars.map(([name, chassis], side) => <article key={side} className="min-w-0 overflow-hidden border border-white/20 border-t-[var(--era)] bg-night">
        <label className={`${label} block p-3 text-muted sm:p-5`}>Car {side === 0 ? 'A' : 'B'}
          <select value={picks[side]} onChange={event => { const index = Number(event.currentTarget.value); setPicks(p => side === 0 ? [index, p[1]] : [p[0], index]) }} className="mt-2 block min-h-11 w-full border border-white/30 bg-asphalt px-2 font-sans text-sm font-semibold normal-case tracking-normal text-smoke">
            {era.cars.map(([option, code], index) => <option key={code} value={index} disabled={index === picks[1 - side]}>{option}</option>)}
          </select>
        </label>
        <div className="relative isolate flex aspect-[4/3] items-end bg-asphalt p-3 sm:aspect-[3/1] sm:p-5">
          <img key={chassis} src={photo(era, picks[side])} alt="" loading="lazy" decoding="async" className="absolute inset-0 -z-20 h-full w-full object-cover" onError={event => { event.currentTarget.hidden = true }} />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-night via-night/40 to-transparent" />
          <h3 className={`${heading} text-xl sm:text-4xl`}>{name}</h3>
        </div>
        <div aria-live="polite" className="p-3 sm:p-5">
          <p className={`${label} text-[var(--era)]`}>{references[side]?.build ? 'Modified build' : 'Factory reference'}</p>
          <p className="mt-2 text-sm leading-relaxed text-muted">{references[side]?.trim ?? 'Reference pending'}</p>
        </div>
      </article>)}
    </div>
    <dl className="mt-4 border border-white/15 bg-night" aria-live="polite">
      {metrics.map(({ key, label: metric, unit, advantage, direction }) => {
        const a = references[0]?.[key], b = references[1]?.[key]
        const delta = a != null && b != null ? a - b : null
        return <div key={key} className="grid grid-cols-2 border-b border-white/15 px-3 py-3 sm:px-5">
          <dt className={`${label} col-span-2 mb-1 text-muted`}>{metric}{delta === 0 && ' · Equal'}</dt>
          {[a, b].map((value, i) => {
            const wins = delta !== null && delta * direction * (i ? -1 : 1) > 0
            return <dd key={i} className={`min-w-0 pr-2 ${wins ? 'text-ice' : 'text-smoke'}`}><span className="sr-only">Car {i ? 'B' : 'A'}: </span><span className="font-display text-2xl font-bold sm:text-4xl">{value == null ? <span className="text-sm font-sans">Not specified</span> : `${value.toLocaleString('en')} ${unit}`}</span>{wins && <span className="block text-sm">{advantage} · {Math.abs(delta).toLocaleString('en')} {unit} difference</span>}</dd>
          })}
        </div>
      })}
      {([['engine', 'Engine configuration'], ['drive', 'Drivetrain'], ['swaps', 'Common swap options']] as const).map(([key, title]) => <div key={key} className="grid grid-cols-2 gap-x-3 border-b border-white/15 px-3 py-3 last:border-0 sm:px-5"><dt className={`${label} col-span-2 mb-1 text-muted`}>{title}</dt>{references.map((ref, i) => <dd key={i} className="break-words text-sm leading-relaxed"><span className="sr-only">Car {i ? 'B' : 'A'}: </span>{ref?.[key] ?? 'Not specified'}</dd>)}</div>)}
    </dl>
    <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted">Nominal factory references for the listed market and trim. Power is in mechanical horsepower; some ratings are converted from PS. Curb weights are approximate and vary with equipment and measurement standards. Modified entries are not ranked where figures are unspecified. Swap examples are aftermarket options, not original equipment.</p>
  </section>
}

const recordings = import.meta.glob<string>('./audio/*.{wav,mp3}', { eager: true, query: '?url', import: 'default' })
const heights = [4, 9, 14, 8, 18, 25, 15, 29, 21, 13, 23, 28, 15, 21, 9, 15, 7, 12, 5]

type Status = 'loading' | 'playing' | 'stopped' | 'ended' | 'missing' | 'error'

export function useEngineAudio() {
  const audio = useRef<HTMLAudioElement | null>(null)
  const [state, setState] = useState<{ id: string; status: Status } | null>(null)
  const stop = () => {
    const node = audio.current
    audio.current = null
    if (node) { node.pause(); node.removeAttribute('src'); node.load() }
  }
  useEffect(() => () => stop(), [])
  const toggle = (id: string) => {
    stop()
    if (state?.id === id && (state.status === 'playing' || state.status === 'loading')) {
      setState({ id, status: 'stopped' })
      return
    }
    const clip = specs[id]?.audio
    const src = clip && recordings[`./audio/${clip}`]
    if (!src) { setState({ id, status: 'missing' }); return }
    const node = new Audio(src)
    audio.current = node
    const update = (status: Status) => { if (audio.current === node) setState({ id, status }) }
    node.onplaying = () => update('playing')
    node.onwaiting = () => update('loading')
    node.onended = () => update('ended')
    node.onerror = () => update('error')
    update('loading')
    void node.play().catch(() => update('error'))
  }
  return { state, toggle }
}

export function EnginePlayer({ id, name, player }: { id: string; name: string; player: ReturnType<typeof useEngineAudio> }) {
  const active = player.state?.id === id ? player.state.status : null
  const clip = specs[id]?.audio
  const available = Boolean(clip && recordings[`./audio/${clip}`])
  const playing = active === 'playing'
  const running = playing || active === 'loading'
  const messages: Record<Status, string> = { loading: 'Loading engine audio…', playing: 'Playing · Synthesized demo', stopped: 'Stopped', ended: 'Clip complete', missing: 'No audio is available for this build yet.', error: 'Audio could not play. Try again.' }
  const control = running ? 'Stop engine audio' : active === 'ended' ? 'Replay engine' : 'Listen to engine'
  return <div className="mt-auto border-t border-white/15 bg-night/75 px-4 py-3">
    <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
      <button onClick={() => player.toggle(id)} aria-label={`${control}: ${name}`} className={`${button} font-display text-base font-bold uppercase tracking-wide`}>{control}</button>
      <svg aria-hidden="true" viewBox="0 0 96 32" className={`h-8 w-24 ${playing ? 'text-ice' : 'text-muted'}`}>
        {heights.map((h, i) => <rect key={i} x={i * 5} y={(32 - h) / 2} width="2" height={h} fill="currentColor" className={playing ? 'motion-safe:animate-pulse' : ''} style={{ animationDelay: `${i * -0.13}s` }} />)}
      </svg>
    </div>
    <p role="status" className={`mt-2 text-sm ${playing ? 'text-ice' : 'text-muted'}`}>{active ? messages[active] : available ? 'Synthesized engine demo' : 'No clip for this build yet'}</p>
  </div>
}
