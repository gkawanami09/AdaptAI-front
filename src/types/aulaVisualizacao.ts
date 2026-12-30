export type AulaVisualizacaoStatus = 'concluida' | 'em-andamento' | 'nao-iniciada'

export type AulaVisualizacaoModuloAula = {
    ordem: number
    titulo: string
    status: 'concluida' | 'atual' | 'bloqueada'
}

export type AulaVisualizacaoModulo = {
    titulo: string
    aulas: AulaVisualizacaoModuloAula[]
}

export type AulaVisualizacaoProximaAula = {
    slug: string
    titulo: string
    duracao_min: number
    dificuldade: string
} | null

// O que o aluno já fez na página, no formato de cada tipo: vídeo {segundos}, conceitos {marcados}.
export type PaginaEstado = Record<string, unknown>

export type PaginaConteudo = {
    id: string
    tipo: string
    titulo: string
    conteudo: Record<string, unknown>
    lista_slug: string | null
}

export type AulaVisualizacaoPagina = PaginaConteudo & {
    duracao_min: number
    ordem: number
    estado: PaginaEstado
    concluida: boolean
}

export type GetAulaVisualizacaoResponse = {
    slug: string
    titulo: string
    materia: string
    materia_cor: 'purple' | 'green' | 'blue' | 'teal' | 'gold' | 'red' | 'gray'
    duracao_min: number
    dificuldade: string
    progresso: number
    status: AulaVisualizacaoStatus
    resumo: string[]
    paginas: AulaVisualizacaoPagina[]
    modulo: AulaVisualizacaoModulo
    proxima_aula: AulaVisualizacaoProximaAula
}

export type PatchPaginaAulaParams = {
    estado?: PaginaEstado
    concluida?: true
}

export type PatchPaginaAulaResponse = {
    pagina_id: string
    concluida: boolean
    progresso: number
    status: AulaVisualizacaoStatus
}
