import type { ComponentType } from 'react'
import { Button } from '../ui/Button'
import { SelectField } from '../ui/SelectField'
import { Switch } from '../ui/Switch'
import { TextField } from '../ui/TextField'
import { ChevronDownIcon, ChevronRightIcon, XIcon } from '../ui/icons'
import type { PaginaAulaAdmin, TipoPagina } from '../../types/aulas'
import type { ListaResumo } from '../../types/listas'
import styles from './LessonContentCard.module.css'

type LessonContentCardProps = {
  pagina: PaginaAulaAdmin
  tipos: TipoPagina[]
  listas: ListaResumo[]
  index: number
  expanded: boolean
  error?: string
  onToggle: () => void
  onChange: (pagina: PaginaAulaAdmin) => void
  onRemove: () => void
}

type EditorProps = Pick<LessonContentCardProps, 'pagina' | 'listas' | 'onChange'>

// Tipo novo de página = um editor e uma linha aqui.
const EDITOR_POR_TIPO: Record<string, ComponentType<EditorProps>> = {
  texto: EditorTexto,
  video: EditorVideo,
  conceitos: EditorConceitos,
  questoes: EditorQuestoes,
}

export function LessonContentCard({
  pagina,
  tipos,
  listas,
  index,
  expanded,
  error,
  onToggle,
  onChange,
  onRemove,
}: LessonContentCardProps) {
  const Editor = EDITOR_POR_TIPO[pagina.tipo] ?? EditorDesconhecido
  const nomeTipo = tipos.find((tipo) => tipo.slug === pagina.tipo)?.nome ?? pagina.tipo

  return (
    <article className={`${styles.card}${error ? ` ${styles.cardError}` : ''}`}>
      <div className={styles.header}>
        <button type="button" className={styles.titleButton} onClick={onToggle} aria-expanded={expanded}>
          {expanded ? <ChevronDownIcon /> : <ChevronRightIcon />}
          <span className={styles.number}>{index + 1}</span>
          <span>
            <strong>{pagina.titulo || `Conteúdo ${index + 1}`}</strong>
            <small>{nomeTipo} · {pagina.duracao_minutos ?? 0} min</small>
          </span>
        </button>
        <Button type="button" variant="outline" size="sm" fullWidth={false} icon={<XIcon />} onClick={onRemove}>
          Remover
        </Button>
      </div>

      {expanded ? (
        <div className={styles.body}>
          <div className={styles.grid}>
            <SelectField
              label="Tipo *"
              value={pagina.tipo}
              onChange={(event) => onChange({ ...pagina, tipo: event.target.value, conteudo: {}, lista_questoes_id: null })}
            >
              {tipos.map((tipo) => (
                <option key={tipo.slug} value={tipo.slug}>{tipo.nome}</option>
              ))}
            </SelectField>
            <TextField
              label="Ordem *"
              type="number"
              min={0}
              value={pagina.ordem}
              onChange={(event) => onChange({ ...pagina, ordem: Number(event.target.value) })}
              required
            />
            <TextField
              label="Duração (minutos)"
              type="number"
              min={1}
              value={pagina.duracao_minutos ?? ''}
              onChange={(event) => onChange({ ...pagina, duracao_minutos: event.target.value ? Number(event.target.value) : null })}
            />
            <div className={styles.switchField}>
              <span>Conteúdo ativo</span>
              <Switch checked={pagina.ativo} onChange={(ativo) => onChange({ ...pagina, ativo })} label="Conteúdo ativo" />
            </div>
          </div>

          <TextField
            label="Título *"
            placeholder="Ex.: Conceitos fundamentais"
            value={pagina.titulo}
            onChange={(event) => onChange({ ...pagina, titulo: event.target.value })}
            minLength={2}
            maxLength={150}
            required
          />

          <Editor pagina={pagina} listas={listas} onChange={onChange} />
          {error ? <p className={styles.error}>{error}</p> : null}
        </div>
      ) : null}
    </article>
  )
}

function EditorTexto({ pagina, onChange }: EditorProps) {
  return (
    <label className={styles.textareaField}>
      <span>Texto * (aceita Markdown)</span>
      <textarea
        className={styles.textarea}
        rows={8}
        placeholder="Escreva o conteúdo, explicações e observações importantes..."
        value={String(pagina.conteudo.markdown ?? '')}
        onChange={(event) => onChange({ ...pagina, conteudo: { ...pagina.conteudo, markdown: event.target.value } })}
        required
      />
    </label>
  )
}

function EditorVideo({ pagina, onChange }: EditorProps) {
  return (
    <TextField
      label="Link do vídeo *"
      type="url"
      placeholder="https://www.youtube.com/watch?v=..."
      value={String(pagina.conteudo.url ?? '')}
      onChange={(event) => onChange({ ...pagina, conteudo: { ...pagina.conteudo, url: event.target.value } })}
      required
    />
  )
}

function EditorConceitos({ pagina, onChange }: EditorProps) {
  const itens = Array.isArray(pagina.conteudo.itens) ? pagina.conteudo.itens : []

  return (
    <label className={styles.textareaField}>
      <span>Conceitos * (um por linha)</span>
      <textarea
        className={styles.textarea}
        rows={5}
        value={itens.join('\n')}
        onChange={(event) => onChange({ ...pagina, conteudo: { ...pagina.conteudo, itens: event.target.value.split('\n') } })}
        required
      />
    </label>
  )
}

function EditorQuestoes({ pagina, listas, onChange }: EditorProps) {
  const listaId = pagina.lista_questoes_id ?? ''
  const foraDasOpcoes = listaId !== '' && !listas.some((lista) => lista.id === listaId)

  return (
    <SelectField
      label="Lista de questões *"
      placeholder="Selecione a lista"
      value={listaId}
      onChange={(event) => onChange({ ...pagina, lista_questoes_id: event.target.value })}
      required
    >
      {foraDasOpcoes ? <option value={listaId}>Lista atual</option> : null}
      {listas.map((lista) => (
        <option key={lista.id} value={lista.id}>{lista.titulo}</option>
      ))}
    </SelectField>
  )
}

function EditorDesconhecido() {
  return <p className={styles.error}>Este tipo de conteúdo ainda não pode ser editado aqui. O que já existe será mantido.</p>
}
