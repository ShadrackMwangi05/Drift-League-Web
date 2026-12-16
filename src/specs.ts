type Reference = {
  trim: string; hp: number | null; kg: number | null; mm: number | null
  engine: string; drive: string; swaps: string; audio?: string; build?: boolean
}

const factory = (trim: string, hp: number, kg: number, mm: number, engine: string, drive: string, swaps: string, audio: string): Reference =>
  ({ trim, hp, kg, mm, engine, drive, swaps, audio })

// Nominal factory trim references; metric PS ratings are converted to mechanical HP and rounded.
// A null figure is deliberately not ranked. Build figures need documentation for an individual car.
export const specs: Record<string, Reference> = {
  S13: factory('1991 K’s SR20DET · Japan', 202, 1170, 2475, '2.0 L turbo inline-four · SR20DET', 'RWD', 'CA18DET, KA24DE-T, 1JZ-GTE', 'sr20det.wav'),
  S14: factory('1994 K’s · Japan', 217, 1220, 2525, '2.0 L turbo inline-four · SR20DET', 'RWD', '1JZ-GTE, 2JZ-GTE, LS V8', 'sr20det.wav'),
  AE86: factory('1985 Trueno GT APEX 3-door · Japan', 128, 960, 2400, '1.6 L NA inline-four · 4A-GE', 'RWD', '20-valve 4A-GE, 3S-GE, F20C', '4a-ge.wav'),
  R32: factory('1991 GTS-t Type M coupe · Japan', 212, 1320, 2615, '2.0 L turbo inline-six · RB20DET', 'RWD', 'RB25DET, RB26DETT, 1JZ-GTE', 'rb20det.wav'),
  FC3S: factory('1990 Turbo II · US', 200, 1270, 2430, '1.3 L turbo twin-rotor · 13B-T', 'RWD', '13B-REW, 20B, LS V8', '13b-t.wav'),
  A70: factory('1989 Turbo manual · US', 232, 1570, 2595, '3.0 L turbo inline-six · 7M-GTE', 'RWD', '1JZ-GTE, 2JZ-GTE', '7m-gte.wav'),
  S15: factory('1999 Spec-R 6MT · Japan', 247, 1240, 2525, '2.0 L turbo inline-four · SR20DET', 'RWD', '1JZ-GTE, 2JZ-GTE, LS V8', 'sr20det.wav'),
  R34: factory('1999 25GT Turbo coupe · Japan', 276, 1410, 2665, '2.5 L turbo inline-six · RB25DET NEO', 'RWD', 'RB26DETT, 1JZ-GTE, 2JZ-GTE', 'rb25det-neo.wav'),
  FD3S: factory('1993 Twin Turbo manual · US', 255, 1280, 2425, '1.3 L twin-turbo twin-rotor · 13B-REW', 'RWD', '20B, LS V8, 2JZ-GTE', '13b-rew.wav'),
  A80: factory('1994 Turbo manual · US', 320, 1570, 2550, '3.0 L twin-turbo inline-six · 2JZ-GTE', 'RWD', 'LS V8 or retained 2JZ', '2jz-gte.wav'),
  Z33: factory('2003 base 6MT · US', 287, 1450, 2650, '3.5 L NA V6 · VQ35DE', 'RWD', 'LS V8, 2JZ-GTE, VQ35HR', 'vq35de.wav'),
  XE10: factory('1998 RS200 6MT · Japan', 207, 1340, 2670, '2.0 L NA inline-four · 3S-GE', 'RWD', '1JZ-GTE, 2JZ-GTE', '3s-ge.wav'),
  JZX100: factory('1997 Tourer V 5MT · Japan', 276, 1480, 2730, '2.5 L turbo inline-six · 1JZ-GTE', 'RWD', '2JZ-GTE or retained 1JZ', '1jz-gte.wav'),
  A90: factory('2021 3.0 automatic · US', 382, 1540, 2470, '3.0 L turbo inline-six · B58', 'RWD', '2JZ-GTE, LS V8, or retained B58', 'b58.wav'),
  R35: factory('2017 Premium · US', 565, 1780, 2780, '3.8 L twin-turbo V6 · VR38DETT', 'AWD', 'Often retains VR38; drift builds may convert to RWD', 'vr38dett.wav'),
  M4: { trim: 'Competition build · no single configuration', build: true, hp: null, kg: null, mm: null, engine: 'Turbo inline-six · S55 (F82) or S58 (G82) if retained', drive: 'Typically RWD in drift competition', swaps: '2JZ-GTE, LS V8, or retained BMW engine', audio: 's58.wav' },
  ZN6: factory('2013 GT86 6MT · Europe', 197, 1250, 2570, '2.0 L NA flat-four · FA20', 'RWD', 'K-series, 2JZ-GTE, LS V8', 'fa20.wav'),
  Z34: factory('2009 base 6MT · US', 332, 1470, 2550, '3.7 L NA V6 · VQ37VHR', 'RWD', 'LS V8, 2JZ-GTE', 'vq37vhr.wav'),
  'S-CHASSIS': { trim: 'Competition build · no single configuration', build: true, hp: null, kg: null, mm: null, engine: 'Varies by chassis and build', drive: 'Typically RWD in drift competition', swaps: 'SR20DET, 1JZ-GTE, 2JZ-GTE, LS V8' },
}
