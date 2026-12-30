import type { CompetenciaItem } from '../components/cards/CompetenciasCard'

export type RedacaoTemaResumo = {
    id: string
    slug: string
    titulo: string
    tag: string
    descricao: string
}

export type GetRedacaoTemasResponse = {
    temas: RedacaoTemaResumo[]
}

export type GetRedacaoTemaResponse = {
    slug: string
    titulo: string
    tag: string
    descricao: string
    competencias: CompetenciaItem[]
    repertorios: string[]
    dica_ada: string | null
}
