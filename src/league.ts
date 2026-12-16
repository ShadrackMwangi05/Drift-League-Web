export const contacts = {
  email: { label: 'Email', value: '' },
  phone: { label: 'Telephone', value: '' },
  instagram: { label: 'Instagram', value: '' },
  youtube: { label: 'YouTube', value: '' },
}

// Place a loop at public/media/silvia-loop.mp4, then set this to '/media/silvia-loop.mp4'.
export const heroVideo = ''

export type Car = [name: string, chassis: string, description: string]
export type Era = {
  id: string; slug: string; number: string; name: string; years: string;
  subtitle: string; summary: string; accent: string; cars: Car[]
}

export const eras: Era[] = [
  {
    id: 'old', slug: 'old-timers', number: '01', name: 'Old Timers', years: '1980s–1990s',
    subtitle: 'Where It All Began.', summary: 'Light chassis, raw feedback and the cars that wrote the first chapter of drifting.', accent: '#ff6b24',
    cars: [
      ['Nissan Silvia S13', 'S13', 'A lightweight, rear-wheel-drive coupe that became a blueprint for generations of drift builds.'],
      ['Nissan Silvia S14', 'S14', 'The Silvia grew wider and more planted, without losing the balance that made the S-chassis a favorite.'],
      ['Toyota AE86', 'AE86', 'Momentum is everything in this light, wonderfully direct rear-wheel-drive Toyota.'],
      ['Nissan Skyline R32', 'R32', 'From rear-drive GTS-t builds to converted GT-Rs, the R32 brought Skyline heritage to the drift grid.'],
      ['Mazda RX-7 FC', 'FC3S', 'Balanced proportions and a compact rotary engine give the FC a character all its own.'],
      ['Toyota Supra MK3', 'A70', 'A turbo-era grand tourer with a long wheelbase and a distinctive silhouette.'],
    ],
  },
  {
    id: 'iconic', slug: 'iconic-era', number: '02', name: 'Iconic Era', years: '2000s',
    subtitle: 'The Generation That Changed Everything.', summary: 'Bigger angle, louder builds and the machines that took drifting global.', accent: '#00e5ff',
    cars: [
      ['Nissan Silvia S15', 'S15', 'The last factory Silvia became a fixture on professional drift grids around the world.'],
      ['Nissan Skyline R34', 'R34', 'Boxy lines and straight-six character made the R34 a defining face of the era.'],
      ['Mazda RX-7 FD', 'FD3S', 'A low-slung rotary icon with a light chassis and unmistakable curves.'],
      ['Toyota Supra MK4', 'A80', 'A muscular Toyota coupe whose 2JZ became a staple of high-power competition builds.'],
      ['Nissan 350Z', 'Z33', 'A naturally aspirated V6 and rear-drive layout made the Z33 an enduring route into drifting.'],
      ['Toyota Altezza', 'XE10', 'A compact sports sedan that proves a serious drift car can have four doors.'],
      ['Toyota Chaser JZX100', 'JZX100', 'A turbocharged four-door from the late 1990s that became a fixture of the 2000s drift scene.'],
    ],
  },
  {
    id: 'future', slug: 'welcome-to-the-future', number: '03', name: 'Welcome to the Future', years: '2010s–2020s',
    subtitle: 'The Evolution Never Stops.', summary: 'Modern engines, purpose-built chassis and a new generation pushing the limits.', accent: '#ff4d97',
    cars: [
      ['Toyota GR Supra', 'A90', 'The Supra name returned with a turbocharged inline-six and a new chapter in competition.'],
      ['Nissan GT-R R35', 'R35', 'Purpose-built rear-drive conversions take this formidable all-wheel-drive platform in a completely different direction.'],
      ['BMW M4 Drift Builds', 'M4', 'Competition M4s combine modern turbo power with chassis development built for tandem battles.'],
      ['Toyota GT86', 'ZN6', 'Low center of gravity and approachable balance make the GT86 a modern driver’s car.'],
      ['Nissan 370Z', 'Z34', 'A short wheelbase and punchy V6 carried the Z’s drift legacy into a new decade.'],
      ['Nissan Silvia Competition Builds', 'S-CHASSIS', 'Classic Silvia shells live on with modern suspension, drivetrains and dedicated competition setups.'],
    ],
  },
]

export const photo = (era: Era, index = 0) => `/media/${era.id}-${index}.webp`
