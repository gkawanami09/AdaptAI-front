import { CardDiv } from './CardDiv'
import { CardHeading } from './CardHeading'
import { corDaCompetencia } from '../../constants/redacao'
import styles from './CompetenciasCard.module.css'

export type CompetenciaItem = {
  numero: number
  titulo: string
  descricao: string
}

type CompetenciasCardProps = {
  title: string
  items: CompetenciaItem[]
}

export function CompetenciasCard({ title, items }: CompetenciasCardProps) {
  return (
    <CardDiv>
      <CardHeading>{title}</CardHeading>

      <div className={styles.list}>
        {items.map((item) => (
          <div className={styles.row} key={item.numero}>
            <span className={`${styles.badge} ${styles[`badge--${corDaCompetencia(item.numero)}`]}`}>{item.numero}</span>

            <div className={styles.info}>
              <span className={styles.itemTitle}>{item.titulo}</span>
              <span className={styles.itemDescription}>{item.descricao}</span>
            </div>
          </div>
        ))}
      </div>
    </CardDiv>
  )
}
