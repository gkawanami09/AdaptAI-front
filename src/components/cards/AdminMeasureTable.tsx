import { Badge } from '../ui/Badge'
import type { BadgeColor } from '../ui/Badge'
import type { MedidaAdministrativa, MedidaTipo } from '../../types/usuarios'
import { formatarDataHora } from '../../utils/datas'
import styles from './AdminMeasureTable.module.css'

const TIPO_LABEL: Record<MedidaTipo, string> = {
  suspensao: 'Suspensão',
  banimento: 'Banimento',
  reativacao: 'Reativação',
  reset_ofensiva: 'Ofensiva zerada',
}

const TIPO_COLOR: Record<MedidaTipo, BadgeColor> = {
  suspensao: 'gold',
  banimento: 'red',
  reativacao: 'teal',
  reset_ofensiva: 'gray',
}

type AdminMeasureTableProps = {
  medidas: MedidaAdministrativa[]
}

function getTipoLabel({ tipo, duracao_dias }: MedidaAdministrativa) {
  if (!duracao_dias) return TIPO_LABEL[tipo]
  return `${TIPO_LABEL[tipo]} · ${duracao_dias} ${duracao_dias === 1 ? 'dia' : 'dias'}`
}

export function AdminMeasureTable({ medidas }: AdminMeasureTableProps) {
  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Tipo</th>
            <th>Motivo</th>
            <th>Administrador</th>
            <th>Data</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {medidas.map((medida) => (
            <tr key={medida.id}>
              <td>
                <Badge color={TIPO_COLOR[medida.tipo]}>{getTipoLabel(medida)}</Badge>
              </td>
              <td>{medida.motivo ?? '—'}</td>
              <td>{medida.administrador ?? '—'}</td>
              <td>{formatarDataHora(medida.criado_em)}</td>
              <td>{medida.em_vigor ? <Badge color="red">Em vigor</Badge> : '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
