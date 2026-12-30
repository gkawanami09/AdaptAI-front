import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { CardDiv } from '../../components/cards/CardDiv'
import { LessonSummaryCard, LessonParagraph } from '../../components/cards/LessonSummaryCard'
import { PaginaAula } from '../../components/lessons/PaginaAula'
import { ModuleLessonsCard } from '../../components/cards/ModuleLessonsCard'
import { NextLessonCard } from '../../components/cards/NextLessonCard'
import { ArrowLeftIcon, ClockIcon, CheckCircleIcon, BarChartIcon } from '../../components/ui/icons'
import { Toast } from '../../components/ui/Toast'
import type { ToastType } from '../../components/ui/Toast'
import styles from './AulaVisualizacao.module.css'

import { atualizarPaginaAula, getAula } from '../../services/aulaVisualizacao'
import type { GetAulaVisualizacaoResponse, PaginaEstado } from '../../types/aulaVisualizacao'
import { useAchievementNotifications } from '../../contexts/AchievementNotificationContext'

export function AulaVisualizacao() {
  const { slug } = useParams<{ slug: string }>()
  const navigate = useNavigate()
  const { checkForNewAchievements } = useAchievementNotifications()

  const [aula, setAula] = useState<GetAulaVisualizacaoResponse | null>(null)
  const [carregando, setCarregando] = useState(false)
  const [erro, setErro] = useState(false)
  const [concluindo, setConcluindo] = useState(false)
  const [toast, setToast] = useState<{ type: ToastType; message: string } | null>(null)

  // Uma gravação por vez: assim a última escolha do aluno é a que fica.
  const filaRef = useRef<Promise<unknown>>(Promise.resolve())

  const carregarAula = useCallback(async () => {
    if (!slug) return
    setCarregando(true)
    setErro(false)

    try {
      const resposta = await getAula(slug)
      setAula(resposta)
    } catch (err) {
      console.error(err)
      setErro(true)
    } finally {
      setCarregando(false)
    }
  }, [slug])

  useEffect(() => {
    carregarAula()
  }, [carregarAula])

  function handleEstadoPagina(paginaId: string, estado: PaginaEstado, concluida?: boolean) {
    if (!slug) return

    setAula((atual) =>
      atual && {
        ...atual,
        paginas: atual.paginas.map((pagina) => (pagina.id === paginaId ? { ...pagina, estado } : pagina)),
      },
    )

    filaRef.current = filaRef.current.then(async () => {
      try {
        const resposta = await atualizarPaginaAula(slug, paginaId, concluida ? { estado, concluida: true } : { estado })
        setAula((atual) =>
          atual && {
            ...atual,
            progresso: resposta.progresso,
            status: resposta.status,
            paginas: atual.paginas.map((pagina) =>
              pagina.id === paginaId ? { ...pagina, concluida: resposta.concluida } : pagina,
            ),
          },
        )
        if (concluida && resposta.status === 'concluida') checkForNewAchievements()
      } catch (err) {
        console.error(err)
        setToast({ type: 'error', message: 'Não foi possível salvar seu progresso.' })
      }
    })
  }

  async function handleMarcarConcluido() {
    if (!slug || !aula || concluindo) return
    setConcluindo(true)

    try {
      await filaRef.current
      for (const pagina of aula.paginas.filter((item) => !item.concluida)) {
        await atualizarPaginaAula(slug, pagina.id, { concluida: true })
      }
      checkForNewAchievements()
      navigate('/dashboard', { replace: true, state: { toast: { type: 'success', message: 'Aula concluída com sucesso!' } } })
    } catch (err) {
      console.error(err)
      setToast({ type: 'error', message: 'Não foi possível concluir a aula. Tente novamente.' })
      setConcluindo(false)
    }
  }

  if (carregando) {
    return (
      <main className={styles.page}>
        <CardDiv>
          <p>Carregando aula...</p>
        </CardDiv>
      </main>
    )
  }

  if (erro || !aula) {
    return (
      <main className={styles.page}>
        <CardDiv>
          <p>Não foi possível carregar a aula.</p>
          <div className={styles.actions}>
            <Button fullWidth={false} onClick={carregarAula}>
              Tentar novamente
            </Button>
          </div>
        </CardDiv>
      </main>
    )
  }

  return (
    <main className={styles.page}>
      {toast && <Toast type={toast.type} message={toast.message} onClose={() => setToast(null)} />}

      <div className={styles.breadcrumb}>
        <Link to="/aulas" className={styles.backLink}>
          <ArrowLeftIcon className={styles.backIcon} />
          Aulas
        </Link>
        <span className={styles.separator}>/</span>
        <span className={styles.current}>{aula.titulo}</span>
      </div>

      <div className={styles.meta}>
        <Badge color={aula.materia_cor}>{aula.materia}</Badge>
        <span className={styles.metaText}>
          <ClockIcon className={styles.metaIcon} />
          {aula.duracao_min} min · {aula.dificuldade}
        </span>
      </div>

      <h1 className={styles.title}>{aula.titulo}</h1>

      <div className={styles.columns}>
        <div className={styles.mainColumn}>
          {aula.resumo.length > 0 && (
            <LessonSummaryCard title="Resumo da aula">
              {aula.resumo.map((paragrafo, index) => (
                <LessonParagraph key={index}>{paragrafo}</LessonParagraph>
              ))}
            </LessonSummaryCard>
          )}

          {aula.paginas.map((pagina) => (
            <PaginaAula
              key={pagina.id}
              pagina={pagina}
              estado={pagina.estado}
              onEstado={(estado, concluida) => handleEstadoPagina(pagina.id, estado, concluida)}
            />
          ))}

          {aula.paginas.length === 0 ? (
            <CardDiv>
              <p>Esta aula ainda não tem conteúdo.</p>
            </CardDiv>
          ) : (
            <div className={styles.actions}>
              <Button
                icon={<CheckCircleIcon />}
                iconPosition="left"
                fullWidth={false}
                onClick={handleMarcarConcluido}
                disabled={concluindo || aula.status === 'concluida'}
              >
                {aula.status === 'concluida' ? 'Aula concluída' : concluindo ? 'Concluindo...' : 'Marcar como concluído'}
              </Button>
            </div>
          )}
        </div>

        <div className={styles.sideColumn}>
          <ModuleLessonsCard
            title={`Módulo: ${aula.modulo.titulo}`}
            lessons={aula.modulo.aulas.map((item) => ({ order: item.ordem, label: item.titulo, status: item.status }))}
          />

          {aula.proxima_aula && (
            <NextLessonCard
              title="Próxima aula"
              icon={<BarChartIcon />}
              iconColor="blue"
              lessonTitle={aula.proxima_aula.titulo}
              duration={`${aula.proxima_aula.duracao_min} min`}
              difficulty={aula.proxima_aula.dificuldade}
            />
          )}
        </div>
      </div>
    </main>
  )
}
