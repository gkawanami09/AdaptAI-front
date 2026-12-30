import type { BadgeColor } from '../components/ui/Badge'

const CORES_COMPETENCIA = ['blue', 'teal', 'purple', 'gold', 'red'] as const
const CORES_TAG: BadgeColor[] = ['purple', 'blue', 'teal', 'gold', 'green', 'red']

export type CompetenciaCor = (typeof CORES_COMPETENCIA)[number]

/** As competências vão de 1 a 5. */
export function corDaCompetencia(numero: number): CompetenciaCor {
  return CORES_COMPETENCIA[numero - 1]
}

/** A mesma tag sai sempre com a mesma cor. */
export function corDaTag(tag: string): BadgeColor {
  const soma = [...tag].reduce((total, letra) => total + letra.charCodeAt(0), 0)
  return CORES_TAG[soma % CORES_TAG.length]
}
