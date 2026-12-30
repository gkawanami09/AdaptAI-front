import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { AdminPageLayout } from '../../components/layout/AdminPageLayout'
import { Breadcrumb } from '../../components/ui/Breadcrumb'
import { TitlePage } from '../../components/ui/TitlePage'
import { TextField } from '../../components/ui/TextField'
import { SegmentedControl } from '../../components/ui/SegmentedControl'
import { FilterChip } from '../../components/ui/FilterChip'
import { Button } from '../../components/ui/Button'
import { Badge } from '../../components/ui/Badge'
import { Modal } from '../../components/ui/Modal'
import { IconPickerGrid } from '../../components/ui/IconPickerGrid'
import { CardDiv } from '../../components/cards/CardDiv'
import { CardHeading } from '../../components/cards/CardHeading'
import { CardIcon } from '../../components/cards/CardIcon'
import { BookIcon, FolderIcon, InfoIcon, SaveIcon, UsersIcon, CheckCircleIcon, CheckIcon } from '../../components/ui/icons'
import styles from './AdminNovaMateria.module.css'

import { MATERIA_AREAS } from '../../constants/materias'
import type { MateriaArea } from '../../constants/materias'
import { postMaterias, patchMateria, getMateriaPorId } from '../../services/materias'

const STATUS_OPTIONS = [
  { value: 'ativa', label: 'Ativa' },
  { value: 'rascunho', label: 'Rascunho' },
]

const ICONE_OPTIONS = ['📐', '⚡', '🧪', '🌿', '🏛️', '✍️', '🌐', '🎨', '📚', '🔬']

const COR_OPTIONS: { hex: string; label: string }[] = [
  { hex: '#6C5CE7', label: 'Roxo' },
  { hex: '#2563EB', label: 'Azul' },
  { hex: '#0D9668', label: 'Verde' },
  { hex: '#B45309', label: 'Dourado' },
  { hex: '#C0362C', label: 'Vermelho' },
]

export function AdminNovaMateria() {
  const navigate = useNavigate()
  const { id } = useParams<{ id: string }>()
  const emEdicao = Boolean(id)
  const [nome, setNome] = useState('')
  const [descricao, setDescricao] = useState('')
  const [area, setArea] = useState<MateriaArea | ''>('')
  const [ordem, setOrdem] = useState('1')
  const [status, setStatus] = useState('ativa')
  const [icone, setIcone] = useState(ICONE_OPTIONS[0])
  const [cor, setCor] = useState(COR_OPTIONS[0].hex)
  const [slug, setSlug] = useState<string | undefined>(undefined)
  const [modalAberto, setModalAberto] = useState<'icone' | 'cor' | null>(null)
  const [carregando, setCarregando] = useState(false)
  const [carregandoMateria, setCarregandoMateria] = useState(emEdicao)
  const [erroCarregamento, setErroCarregamento] = useState('')
  const [erroSalvar, setErroSalvar] = useState('')
  const [erroValidacao, setErroValidacao] = useState('')

  const nomePreview = nome || 'Nova matéria'

  useEffect(() => {
    if (!id) return

    let cancelado = false

    async function carregarMateria() {
      setCarregandoMateria(true)
      setErroCarregamento('')
      try {
        const response = await getMateriaPorId(id!)
        if (cancelado) return

        const materia = response.materia
        setNome(materia.nome)
        setDescricao(materia.descricao ?? '')
        setArea(materia.area)
        setIcone(materia.icone ?? ICONE_OPTIONS[0])
        setCor(materia.cor ?? COR_OPTIONS[0].hex)
        setOrdem(String(materia.ordem))
        setStatus(materia.ativo ? 'ativa' : 'rascunho')
        setSlug(materia.slug)
      } catch (err) {
        console.error(err)
        if (!cancelado) setErroCarregamento('Não foi possível carregar essa matéria.')
      } finally {
        if (!cancelado) setCarregandoMateria(false)
      }
    }

    carregarMateria()
    return () => {
      cancelado = true
    }
  }, [id])

  function handleCancelar() {
    navigate('/admin/materias')
  }

  function handleAlterarIcone() {
    setModalAberto('icone')
  }

  function handleAlterarCor() {
    setModalAberto('cor')
  }

  function handleFecharModal() {
    setModalAberto(null)
  }

  function handleSelecionarIcone(value: string) {
    setIcone(value)
    setModalAberto(null)
  }

  function handleSelecionarCor(hex: string) {
    setCor(hex)
    setModalAberto(null)
  }

  function handleSelecionarArea(value: MateriaArea) {
    setArea(value)
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setErroValidacao('')
    setErroSalvar('')

    if (!nome.trim()) {
      setErroValidacao('Informe o nome da matéria.')
      return
    }
    if (!area) {
      setErroValidacao('Selecione a área do conhecimento.')
      return
    }
    if (!ordem || Number(ordem) < 1) {
      setErroValidacao('A ordem de exibição deve ser um número maior ou igual a 1.')
      return
    }

    const payload = {
      nome: nome.trim(),
      area,
      icone,
      cor,
      ordem: Number(ordem),
      ativo: status === 'ativa',
      descricao: descricao.trim() || null,
    }

    setCarregando(true)
    try {
      const response = emEdicao ? await patchMateria(id!, payload) : await postMaterias(payload)
      navigate('/admin/materias', {
        state: { toast: { type: 'success', message: response.mensagem || 'Matéria salva com sucesso.' } },
      })
    } catch (err) {
      console.error(err)
      setErroSalvar(err instanceof Error ? err.message : 'Não foi possível salvar a matéria. Tente novamente.')
    } finally {
      setCarregando(false)
    }
  }

  function handleVerModulos() {
    if (!id) return
    navigate(`/admin/materias/${id}`)
  }

  return (
    <AdminPageLayout>
      <div className={styles.page}>
        <Breadcrumb
          items={[
            { label: 'Conteúdos', to: '/admin' },
            { label: 'Matérias', to: '/admin/materias' },
            { label: emEdicao ? 'Editar matéria' : 'Nova matéria' },
          ]}
        />

        <div className={styles.header}>
          <TitlePage
            title={emEdicao ? 'Editar matéria' : 'Nova matéria'}
            subtitle={
              emEdicao
                ? 'Atualize as informações desta matéria'
                : 'Cadastre uma nova matéria para organizar módulos e aulas'
            }
          />

          <div className={styles.headerActions}>
            <Button type="button" variant="outline" fullWidth={false} onClick={handleCancelar} disabled={carregando}>
              Cancelar
            </Button>
            <Button
              type="submit"
              form="nova-materia-form"
              fullWidth={false}
              icon={<SaveIcon />}
              iconPosition="left"
              disabled={carregando || carregandoMateria}
            >
              {carregando ? 'Salvando...' : emEdicao ? 'Salvar alterações' : 'Salvar matéria'}
            </Button>
          </div>
        </div>

        {carregandoMateria && (
          <CardDiv>
            <p className={styles.fieldHint}>Carregando dados da matéria...</p>
          </CardDiv>
        )}

        {erroCarregamento && (
          <CardDiv>
            <p className={styles.fieldHint}>{erroCarregamento}</p>
          </CardDiv>
        )}

        {(erroValidacao || erroSalvar) && (
          <div className={styles.alert} role="alert">
            {erroValidacao || erroSalvar}
          </div>
        )}

        <form id="nova-materia-form" className={styles.contentRow} onSubmit={handleSubmit}>
          <div className={styles.mainColumn}>
            <CardDiv>
              <CardHeading>Informações principais</CardHeading>

              <div className={styles.grid}>
                <TextField
                  id="nome"
                  label="Nome da matéria *"
                  placeholder="Ex.: Matemática"
                  value={nome}
                  onChange={(event) => setNome(event.target.value)}
                  required
                />
                <span />
                <div className={styles.fieldGroup}>
                  <span className={styles.fieldLabel}>Área do conhecimento *</span>
                  <span className={styles.fieldHint}>Selecione a área relacionada a esta matéria.</span>
                  <div className={styles.areaChips}>
                    {MATERIA_AREAS.map((item) => (
                      <FilterChip
                        key={item.value}
                        label={item.label}
                        selected={area === item.value}
                        onClick={() => handleSelecionarArea(item.value)}
                      />
                    ))}
                  </div>
                </div>

                <div className={styles.fieldGroup}>
                  <span className={styles.fieldLabel}>Ícone / categoria *</span>
                  <div className={styles.iconPicker}>
                    <CardIcon hex={cor}>{icone}</CardIcon>
                    <span className={styles.iconPickerText}>
                      {nomePreview}
                      <small>Ícone selecionado</small>
                    </span>
                    <Button type="button" variant="outline" size="sm" fullWidth={false} onClick={handleAlterarIcone}>
                      Alterar ícone
                    </Button>
                  </div>
                </div>

                <div className={styles.fieldGroup}>
                  <span className={styles.fieldLabel}>Cor de destaque *</span>
                  <button type="button" className={styles.colorPicker} onClick={handleAlterarCor}>
                    <span className={styles.colorSwatch} style={{ background: cor }} />
                    {cor.toUpperCase()}
                  </button>
                </div>

                <TextField
                  id="ordem"
                  label="Ordem de exibição *"
                  type="number"
                  min={1}
                  value={ordem}
                  onChange={(event) => setOrdem(event.target.value)}
                  required
                />
                <div className={styles.fieldGroup}>
                  <span className={styles.fieldLabel}>Status *</span>
                  <SegmentedControl options={STATUS_OPTIONS} value={status} onChange={setStatus} />
                </div>

                <span className={styles.fieldHint}>Define a posição da matéria na listagem.</span>
              </div>

              <label className={styles.textareaField}>
                <span>Descrição</span>
                <textarea
                  value={descricao}
                  onChange={(event) => setDescricao(event.target.value)}
                  rows={4}
                  placeholder="Descreva o conteúdo abordado nesta matéria..."
                  disabled={carregando}
                />
              </label>

              {slug && (
                <div className={styles.fieldGroup}>
                  <span className={styles.fieldLabel}>Slug</span>
                  <span className={styles.fieldHint}>{slug} — gerado automaticamente, usado como identificador em outras telas.</span>
                </div>
              )}
            </CardDiv>
          </div>

          <div className={styles.sideColumn}>
            <CardDiv>
              <CardHeading>Pré-visualização</CardHeading>
              <p className={styles.previewHint}>Veja como sua matéria aparecerá na interface.</p>

              <div className={styles.previewCard}>
                <div className={styles.previewTop}>
                  <CardIcon hex={cor}>{icone}</CardIcon>
                  {status === 'ativa' ? <Badge color="teal">Ativa</Badge> : <Badge color="gold">Rascunho</Badge>}
                </div>
                <p className={styles.previewTitle}>{nomePreview}</p>
                <Badge color="blue">{nomePreview}</Badge>
                <p className={styles.previewMeta}>
                  <FolderIcon className={styles.previewMetaIcon} /> 0 módulos · 0 aulas
                </p>
                <Button
                  type="button"
                  icon={<FolderIcon />}
                  iconPosition="left"
                  onClick={handleVerModulos}
                  disabled={!id}
                  title={id ? undefined : 'Disponível depois de salvar a matéria'}
                >
                  Ver módulos
                </Button>
              </div>
            </CardDiv>

            <CardDiv>
              <CardHeading>Resumo</CardHeading>
              <div className={styles.summaryList}>
                <div className={styles.summaryRow}>
                  <span className={styles.summaryLabel}>
                    <FolderIcon className={styles.summaryIcon} /> Módulos
                  </span>
                  <span className={styles.summaryValue}>0</span>
                </div>
                <div className={styles.summaryRow}>
                  <span className={styles.summaryLabel}>
                    <BookIcon className={styles.summaryIcon} /> Aulas
                  </span>
                  <span className={styles.summaryValue}>0</span>
                </div>
                <div className={styles.summaryRow}>
                  <span className={styles.summaryLabel}>
                    <UsersIcon className={styles.summaryIcon} /> Criado por
                  </span>
                  <span className={styles.summaryValue}>Admin</span>
                </div>
                <div className={styles.summaryRow}>
                  <span className={styles.summaryLabel}>
                    <CheckCircleIcon className={styles.summaryIcon} /> Status
                  </span>
                  {status === 'ativa' ? <Badge color="teal">Ativa</Badge> : <Badge color="gold">Rascunho</Badge>}
                </div>
              </div>
            </CardDiv>

            <CardDiv tone="purple">
              <div className={styles.infoCallout}>
                <InfoIcon className={styles.infoIcon} />
                <p>Após salvar, você poderá adicionar módulos e aulas à matéria.</p>
              </div>
            </CardDiv>
          </div>
        </form>

        {modalAberto === 'icone' && (
          <Modal title="Escolher ícone" onClose={handleFecharModal}>
            <IconPickerGrid
              options={ICONE_OPTIONS.map((value) => ({ value, icon: value, hex: cor }))}
              value={icone}
              onChange={handleSelecionarIcone}
            />
          </Modal>
        )}

        {modalAberto === 'cor' && (
          <Modal title="Escolher cor de destaque" onClose={handleFecharModal}>
            <div className={styles.colorOptions}>
              {COR_OPTIONS.map((option) => (
                <button
                  key={option.hex}
                  type="button"
                  className={styles.colorOption}
                  onClick={() => handleSelecionarCor(option.hex)}
                  aria-pressed={option.hex.toUpperCase() === cor.toUpperCase()}
                >
                  <span className={styles.colorOptionSwatch} style={{ background: option.hex }}>
                    {option.hex.toUpperCase() === cor.toUpperCase() && (
                      <CheckIcon className={styles.colorOptionCheck} />
                    )}
                  </span>
                  <span className={styles.colorOptionLabel}>{option.label}</span>
                </button>
              ))}
            </div>

            <div className={styles.customColorRow}>
              <label className={styles.customColorSwatch} style={{ background: cor }}>
                <input
                  type="color"
                  className={styles.customColorInput}
                  value={cor}
                  onChange={(event) => setCor(event.target.value)}
                  aria-label="Escolher cor personalizada"
                />
              </label>
              <span className={styles.customColorLabel}>
                Cor personalizada
                <small>{cor.toUpperCase()}</small>
              </span>
            </div>
          </Modal>
        )}
      </div>
    </AdminPageLayout>
  )
}
