import type { BadgeColor } from '../components/ui/Badge'
import type { UsuarioCargo } from '../types/usuarios'

export const CARGO_LABEL: Record<UsuarioCargo, string> = {
  aluno: 'Aluno',
  professor: 'Professor',
  admin: 'Administrador',
}

export const CARGO_BADGE_COLOR: Record<UsuarioCargo, BadgeColor> = {
  aluno: 'gray',
  professor: 'purple',
  admin: 'blue',
}

export const CARGOS = Object.keys(CARGO_LABEL) as UsuarioCargo[]
