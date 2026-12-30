import type { ComponentType } from 'react'
import { useNavigate } from 'react-router-dom'
import { CardDiv } from '../cards/CardDiv'
import { CardHeading } from '../cards/CardHeading'
import { LessonConceptsCard } from '../cards/LessonConceptsCard'
import { LessonSummaryCard } from '../cards/LessonSummaryCard'
import { Button } from '../ui/Button'
import { Markdown } from '../ui/Markdown'
import { VideoPlayer } from '../ui/VideoPlayer'
import { BookIcon } from '../ui/icons'
import type { PaginaConteudo, PaginaEstado } from '../../types/aulaVisualizacao'
import styles from './PaginaAula.module.css'

type PaginaAulaProps = {
  pagina: PaginaConteudo
  estado: PaginaEstado
  onEstado: (estado: PaginaEstado, concluida?: boolean) => void
}

// Tipo novo de página = um componente e uma linha aqui.
const COMPONENTE_POR_TIPO: Record<string, ComponentType<PaginaAulaProps>> = {
  texto: PaginaTexto,
  video: PaginaVideo,
  conceitos: PaginaConceitos,
  questoes: PaginaQuestoes,
}

export function PaginaAula(props: PaginaAulaProps) {
  const Componente = COMPONENTE_POR_TIPO[props.pagina.tipo] ?? PaginaDesconhecida
  return <Componente {...props} />
}

function PaginaTexto({ pagina }: PaginaAulaProps) {
  return (
    <LessonSummaryCard title={pagina.titulo}>
      <Markdown>{String(pagina.conteudo.markdown ?? '')}</Markdown>
    </LessonSummaryCard>
  )
}

function PaginaVideo({ pagina, estado, onEstado }: PaginaAulaProps) {
  return (
    <VideoPlayer
      src={String(pagina.conteudo.url ?? '')}
      initialSeconds={Number(estado.segundos) || 0}
      onProgress={(segundos) => onEstado({ segundos })}
      onEnded={(segundos) => onEstado({ segundos }, true)}
    />
  )
}

function PaginaConceitos({ pagina, estado, onEstado }: PaginaAulaProps) {
  const itens = Array.isArray(pagina.conteudo.itens) ? pagina.conteudo.itens.map(String) : []
  const marcados = Array.isArray(estado.marcados) ? estado.marcados.map(Number) : []

  function handleToggle(id: string, marcado: boolean) {
    const indice = Number(id)
    const novos = marcado ? [...marcados, indice].sort((a, b) => a - b) : marcados.filter((item) => item !== indice)
    onEstado({ marcados: novos }, novos.length === itens.length)
  }

  return (
    <LessonConceptsCard
      title={pagina.titulo}
      items={itens.map((label, indice) => ({ id: String(indice), label, checked: marcados.includes(indice) }))}
      onToggle={handleToggle}
    />
  )
}

function PaginaQuestoes({ pagina }: PaginaAulaProps) {
  const navigate = useNavigate()

  return (
    <CardDiv>
      <div className={styles.questoes}>
        <CardHeading>{pagina.titulo}</CardHeading>
        <Button
          variant="outline"
          icon={<BookIcon />}
          iconPosition="left"
          fullWidth={false}
          disabled={!pagina.lista_slug}
          onClick={() => navigate(`/questoes/${pagina.lista_slug}`)}
        >
          Fazer questões
        </Button>
      </div>
    </CardDiv>
  )
}

function PaginaDesconhecida({ pagina }: PaginaAulaProps) {
  return (
    <CardDiv>
      <CardHeading>{pagina.titulo}</CardHeading>
      <p className={styles.aviso}>Este conteúdo ainda não pode ser exibido nesta versão do app.</p>
    </CardDiv>
  )
}
