import { Badge } from '../ui/Badge'
import type { UsuarioStatus } from '../../types/usuarios'

const STATUS_LABEL: Record<UsuarioStatus, string> = {
  ativo: 'Ativo',
  suspenso: 'Suspenso',
  banido: 'Banido',
  pendente: 'E-mail pendente',
}

const STATUS_COLOR: Record<UsuarioStatus, 'teal' | 'gold' | 'red' | 'gray'> = {
  ativo: 'teal',
  suspenso: 'gold',
  banido: 'red',
  pendente: 'gray',
}

type UserStatusBadgeProps = {
  status: UsuarioStatus
}

export function UserStatusBadge({ status }: UserStatusBadgeProps) {
  return <Badge color={STATUS_COLOR[status]}>{STATUS_LABEL[status]}</Badge>
}
