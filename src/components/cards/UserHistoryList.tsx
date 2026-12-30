import { Badge } from '../ui/Badge'
import type { HistoricoItem } from '../../types/usuarios'
import { formatarDataHora } from '../../utils/datas'
import styles from './UserHistoryList.module.css'

const TIPO_LABEL: Record<string, string> = {
  aula_concluida: 'Aula',
}

type UserHistoryListProps = {
  itens: HistoricoItem[]
}

export function UserHistoryList({ itens }: UserHistoryListProps) {
  return (
    <div className={styles.list}>
      {itens.map((item) => (
        <div className={styles.item} key={item.id}>
          <Badge color="teal">{TIPO_LABEL[item.tipo] ?? 'Atividade'}</Badge>
          <div className={styles.info}>
            <span className={styles.descricao}>{item.descricao}</span>
            <span className={styles.data}>{formatarDataHora(item.criado_em)}</span>
          </div>
        </div>
      ))}
    </div>
  )
}
