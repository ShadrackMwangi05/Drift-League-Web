import { useState } from 'react'
import { eras } from './league'

const route = 'M95 338 C143 337 229 332 252 291 C279 244 178 219 184 163 C192 101 266 53 358 62 C458 73 462 178 530 167 C583 159 628 92 685 122 C743 154 680 244 595 265 C505 287 434 217 405 272 C382 314 446 344 530 347 L671 347'
const zones = [
  { name: 'Initiation Zone', type: 'Entry', x: 147, y: 335, color: '#f4f4f6', action: 'Start the drift within the marked entry window and establish angle before the first bend.', judge: 'A committed entry, controlled rotation and a repeatable line.', mistake: 'Initiating too early or late, or making a visible second correction.' },
  { name: 'Outer Clipping Zone 1', type: 'Outer clipping zone', x: 185, y: 164, color: '#ff4d97', action: 'Bring the rear of the car close to the outside edge and follow the marked zone.', judge: 'Depth into the zone and sustained angle from entry to exit.', mistake: 'Cutting inside, over-rotating or leaving the track.' },
  { name: 'Transition Zone', type: 'Direction change', x: 420, y: 89, color: '#00e5ff', action: 'Transfer from one drift direction to the other without unnecessary straightening.', judge: 'A decisive, smooth change of direction that preserves the intended line.', mistake: 'Hesitation, a prolonged straight section or repeated corrections.' },
  { name: 'Touch-and-Go Zone', type: 'Brief line target', x: 558, y: 155, color: '#ff6b24', action: 'Briefly place the rear of the car in the marked area, then move back onto the next line. No physical contact is intended.', judge: 'Clean placement and a smooth exit without sacrificing angle.', mistake: 'Missing the target, staying out too long or contacting a barrier.' },
  { name: 'Outer Clipping Zone 2', type: 'Outer clipping zone', x: 667, y: 225, color: '#ff4d97', action: 'Carry the rear along the second outside zone as the bend opens.', judge: 'Early placement, use of the full zone and control toward the next transition.', mistake: 'Entering shallow, dropping a wheel outside the course or straightening on exit.' },
  { name: 'Finish Zone', type: 'Scored exit', x: 609, y: 347, color: '#f4f4f6', action: 'Maintain the required drift through the finish marker before straightening in the runoff.', judge: 'A completed run with a deliberate, controlled exit.', mistake: 'Ending the drift before the line or leaving the intended course.' },
]

const context = [
  'Old Timers: Lighter chassis and less power put extra emphasis on momentum and clean weight transfer. A tidy line still matters more than the age of the car.',
  'Iconic Era: Turbocharged builds helped define the period. Watch how drivers manage throttle response while holding consistent angle through the zone.',
  'Welcome to the Future: Modern competition builds can sustain more angle and speed. The same judges’ priorities apply: hit the line, hold angle and stay in control.',
]

export default function TrackMap() {
  const [era, setEra] = useState(0)
  const [selected, setSelected] = useState(0)
  const zone = zones[selected]
  return <section id="track-map" tabIndex={-1} aria-labelledby="track-title" className="mx-auto w-full max-w-[1536px] scroll-mt-24 px-5 pb-16 outline-none sm:px-9 sm:pb-24 lg:px-[5.1%]">
    <p className="mb-3 font-mono text-sm font-bold uppercase tracking-[.18em] text-ice">// Course walkthrough</p>
    <h2 id="track-title" className="font-display text-5xl leading-none font-black uppercase italic sm:text-7xl">Read the track.</h2>
    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">Select a numbered zone to see how it’s judged. This conceptual demonstration is not an officially certified competition track.</p>
    <fieldset className="my-5">
      <legend className="mb-2 font-mono text-sm uppercase tracking-wider">Judging perspective</legend>
      <div className="flex flex-wrap gap-2">
        {eras.map((item, index) => <label key={item.id} className="relative cursor-pointer">
          <input type="radio" name="track-era" checked={era === index} onChange={() => setEra(index)} className="peer sr-only" />
          <span className="flex min-h-11 items-center border border-white/25 bg-asphalt px-3 text-sm font-semibold peer-checked:border-ice peer-checked:text-ice peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ice">{item.name}</span>
        </label>)}
      </div>
    </fieldset>
    <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr]">
      <div className="min-w-0 border border-white/20 bg-asphalt p-2 sm:p-4">
        <div className="relative">
          <svg viewBox="0 0 760 420" className="block w-full" aria-hidden="true">
            <defs><pattern id="track-grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" stroke="#272b39" fill="none" /></pattern></defs>
            <rect width="760" height="420" fill="#10111a" /><rect width="760" height="420" fill="url(#track-grid)" />
            <path d={route} fill="none" stroke="#424658" strokeWidth="59" strokeLinecap="round" />
            <path d={route} fill="none" stroke="#222531" strokeWidth="55" strokeLinecap="round" />
            <path d="M156 195Q141 146 193 99M716 195Q689 242 638 263" fill="none" stroke="#ff1478" strokeWidth="10" strokeLinecap="round" />
            <path d="M531 139Q557 137 574 119" fill="none" stroke="#ff6b24" strokeWidth="10" strokeLinecap="round" />
            <path d="M111 313v48m12-49v47m540-39v54m12-54v54" stroke="#f4f4f6" strokeWidth="3" strokeDasharray="5 4" />
            <path d={route} fill="none" stroke="#00e5ff" strokeWidth="4" strokeLinecap="round" />
            {[['228', '313', '-34'], ['267', '72', '-18'], ['497', '161', '31'], ['705', '153', '95'], ['482', '252', '192'], ['487', '343', '10']].map(([x, y, angle]) => <path key={x} d="M-8-8L3 0-8 8" transform={`translate(${x} ${y}) rotate(${angle})`} fill="none" stroke="#00e5ff" strokeWidth="4" />)}
            <circle r="6" fill="#f4f4f6" stroke="#00e5ff" strokeWidth="4" className="hidden motion-safe:block"><animateMotion dur="12s" repeatCount="indefinite" path={route} /></circle>
            <g fill="#f4f4f6" fontSize="24" fontWeight="bold" fontFamily="monospace"><text x="31" y="398">START</text><text x="624" y="398">FINISH</text></g>
          </svg>
          {zones.map((item, index) => <button key={item.name} type="button" aria-label={item.name} aria-pressed={selected === index} onClick={() => setSelected(index)} className="absolute grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full font-mono text-sm font-bold text-night focus-visible:outline-white" style={{ left: `${item.x / 7.6}%`, top: `${item.y / 4.2}%` }}>
            <span className={`grid size-7 place-items-center rounded-full transition-shadow sm:size-8 ${selected === index ? 'ring-2 ring-white ring-offset-2 ring-offset-night' : 'hover:ring-2 hover:ring-white'}`} style={{ backgroundColor: item.color }}>{index + 1}</span>
          </button>)}
        </div>
        <ul aria-label="Track legend" className="flex flex-wrap gap-x-4 gap-y-2 px-2 py-3 text-sm text-muted">
          {[['#00e5ff', 'Racing line'], ['#ff4d97', 'Outer clipping'], ['#ff6b24', 'Touch-and-go'], ['#f4f4f6', 'Entry / finish']].map(([color, title]) => <li key={title} className="flex items-center gap-2"><span className="size-2.5" style={{ backgroundColor: color }} />{title}</li>)}
        </ul>
      </div>
      <article aria-live="polite" className="border border-white/20 border-t-2 bg-asphalt p-5 sm:p-6" style={{ borderTopColor: zone.color }}>
        <p className="font-mono text-sm font-bold uppercase tracking-wider" style={{ color: zone.color }}>0{selected + 1} / {zone.type}</p>
        <h3 className="mt-2 font-display text-4xl leading-none font-black uppercase italic">{zone.name}</h3>
        <dl className="mt-4 grid gap-3 text-sm leading-relaxed">
          {[[ 'Driver’s task', zone.action], ['What judges look for', zone.judge], ['Common deductions', zone.mistake]].map(([title, value]) => <div key={title}><dt className="font-bold text-smoke">{title}</dt><dd className="text-muted">{value}</dd></div>)}
        </dl>
        <p className="mt-4 border-t border-white/15 pt-3 text-sm leading-relaxed text-muted"><strong className="block text-ice">Same criteria. Different style.</strong>{context[era]}</p>
      </article>
    </div>
  </section>
}
