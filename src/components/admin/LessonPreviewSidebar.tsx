import { Badge } from '../ui/Badge'
import { ClockIcon, FileTextIcon, PlayIcon } from '../ui/icons'
import { DIFICULDADE_LABEL } from '../../constants/aulas'
import { getYoutubeId } from '../../utils/youtube'
import type { AulaDificuldade, PaginaAulaAdmin } from '../../types/aulas'
import styles from './LessonPreviewSidebar.module.css'

type LessonPreviewSidebarProps = {
  titulo: string
  materia: string
  topico: string
  dificuldade: AulaDificuldade
  ativo: boolean
  maisCobrado: boolean
  paginas: PaginaAulaAdmin[]
}

export function LessonPreviewSidebar({
  titulo,
  materia,
  topico,
  dificuldade,
  ativo,
  maisCobrado,
  paginas,
}: LessonPreviewSidebarProps) {
  const totalDuration = paginas.reduce((total, item) => total + (item.duracao_minutos ?? 0), 0)
  const video = paginas.find((item) => item.tipo === 'video')
  const videoId = getYoutubeId(String(video?.conteudo.url ?? ''))

  return (
    <aside className={styles.sidebar}>
      <section className={styles.panel}>
        <h2>Pré-visualização do vídeo</h2>
        <div className={styles.video}>
          {videoId ? <img src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`} alt="Thumbnail do primeiro vídeo da aula" /> : <div className={styles.placeholder}>Adicione um link do YouTube para visualizar a capa</div>}
          {videoId ? <span className={styles.play}><PlayIcon /></span> : null}
        </div>
        <small>Prévia baseada no primeiro conteúdo em vídeo.</small>
      </section>

      <section className={styles.panel}>
        <h2>Prévia do card da aula</h2>
        <div className={styles.lessonCard}>
          <div className={styles.lessonIcon}>f(x)</div>
          <div className={styles.lessonInfo}>
            <strong>{titulo || 'Título da nova aula'}</strong>
            <Badge color="blue">{materia || 'Matéria'}</Badge>
            <span><ClockIcon /> {totalDuration} min <i /> {DIFICULDADE_LABEL[dificuldade]}</span>
          </div>
        </div>
        <div className={styles.previewButton}>Ver aula</div>
      </section>

      <section className={styles.panel}>
        <h2>Resumo rápido</h2>
        <dl className={styles.summary}>
          <div><dt>Matéria</dt><dd>{materia || '—'}</dd></div>
          <div><dt>Tópico</dt><dd>{topico || '—'}</dd></div>
          <div><dt>Conteúdos</dt><dd><FileTextIcon /> {paginas.length}</dd></div>
          <div><dt>Tempo total</dt><dd>{totalDuration} min</dd></div>
          <div><dt>Status</dt><dd className={ativo ? styles.active : styles.draft}>{ativo ? 'Ativa' : 'Rascunho'}</dd></div>
          <div><dt>Mais cobrada</dt><dd>{maisCobrado ? 'Sim' : 'Não'}</dd></div>
        </dl>
      </section>
    </aside>
  )
}
