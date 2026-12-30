import { Badge } from '../ui/Badge'
import { SelectField } from '../ui/SelectField'
import { Switch } from '../ui/Switch'
import { UserStatusBadge } from './UserStatusBadge'
import { CARGO_BADGE_COLOR, CARGO_LABEL } from '../../constants/usuarios'
import type { UsuarioResumo, UsuarioCargo } from '../../types/usuarios'
import styles from './PermissionTable.module.css'

type PermissionTableProps = {
  usuarios: UsuarioResumo[]
  onAlterarCargo: (usuario: UsuarioResumo, cargo: UsuarioCargo) => void
  onAlterarStatus: (usuario: UsuarioResumo, ativo: boolean) => void
}

export function PermissionTable({ usuarios, onAlterarCargo, onAlterarStatus }: PermissionTableProps) {
  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Nome</th>
            <th>Email</th>
            <th>Cargo</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {usuarios.map((usuario) => (
            <tr key={usuario.id}>
              <td className={styles.nome}>{usuario.nome}</td>
              <td className={styles.email}>{usuario.email}</td>
              <td>
                <div className={styles.cargoCell}>
                  <Badge color={CARGO_BADGE_COLOR[usuario.cargo]}>{CARGO_LABEL[usuario.cargo]}</Badge>
                  <SelectField
                    id={`cargo-${usuario.id}`}
                    label=""
                    value={usuario.cargo}
                    onChange={(event) => onAlterarCargo(usuario, event.target.value as UsuarioCargo)}
                  >
                    {Object.entries(CARGO_LABEL).map(([value, label]) => (
                      <option key={value} value={value}>
                        {label}
                      </option>
                    ))}
                  </SelectField>
                </div>
              </td>
              <td>
                <div className={styles.statusCell}>
                  <Switch
                    checked={usuario.status === 'ativo'}
                    onChange={(checked) => onAlterarStatus(usuario, checked)}
                    label={`Status de ${usuario.nome}`}
                  />
                  <UserStatusBadge status={usuario.status} />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
