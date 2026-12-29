import {
  siBlender,
  siChakraui,
  siJavascript,
  siNextdotjs,
  siOpenjdk,
  siPostgresql,
  siReact,
  siSpringboot,
  siWebgl
} from 'simple-icons'

// Couleur de marque, sauf si elle se perd sur fond sombre ou clair.
const TECH = {
  'Next.js': [siNextdotjs.path],
  React: [siReact.path, '#1aa9cf'],
  'Chakra UI': [siChakraui.path, '#1bb2a9'],
  TCGdex: [
    'M3 6.5 12.5 4l4.2 15.800L7.200 22.300zM14 4l1-2 7 3.2-5 11z',
    '#e2574c'
  ],
  Java: [siOpenjdk.path, '#e76f00'],
  'Spring Boot': [siSpringboot.path, '#6db33f'],
  PostgreSQL: [siPostgresql.path, '#5b87e8'],
  WebGL: [siWebgl.path, '#d9483b'],
  Blender: [siBlender.path, '#e87d0d'],
  JavaScript: [siJavascript.path, '#d9b800']
} as const

export type Tech = keyof typeof TECH

export function Stack({ of }: { of: Tech[] }) {
  return (
    <ul className="stack">
      {of.map(name => {
        const [path, color = 'currentColor'] = TECH[name]
        return (
          <li key={name}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path fill={color} d={path} />
            </svg>
            {name}
          </li>
        )
      })}
    </ul>
  )
}

export function FlagFr() {
  return (
    <svg viewBox="0 0 30 20" aria-hidden="true">
      <path fill="#fff" d="M0 0h30v20H0z" />
      <path fill="#0a3a94" d="M0 0h10v20H0z" />
      <path fill="#e1323e" d="M20 0h10v20H20z" />
    </svg>
  )
}

export function FlagEn() {
  return (
    <svg viewBox="0 0 30 20" aria-hidden="true">
      <path fill="#12296b" d="M0 0h30v20H0z" />
      <path stroke="#fff" strokeWidth="4" d="m0 0 30 20M30 0 0 20" />
      <path stroke="#cf1b35" strokeWidth="1.6" d="m0 0 30 20M30 0 0 20" />
      <path stroke="#fff" strokeWidth="6.6" d="M15 0v20M0 10h30" />
      <path stroke="#cf1b35" strokeWidth="4" d="M15 0v20M0 10h30" />
    </svg>
  )
}
