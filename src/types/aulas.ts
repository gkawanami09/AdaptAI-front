export type AulaDificuldade = 'facil' | 'medio' | 'dificil'

export type Aula = {
    id: string
    topico_id: string
    materia_id: string
    titulo: string
    slug: string
    resumo: string | null
    dificuldade: AulaDificuldade
    mais_cobrado: boolean
    ordem: number
    ativo: boolean
}

// O formato de `conteudo` depende do tipo: texto {markdown}, video {url}, conceitos {itens}.
// O tipo questoes usa `lista_questoes_id`.
export type PaginaAulaAdmin = {
    id?: string
    tipo: string
    titulo: string
    conteudo: Record<string, unknown>
    lista_questoes_id: string | null
    duracao_minutos: number | null
    ordem: number
    ativo: boolean
}

export type PaginaAulaResumo = Pick<PaginaAulaAdmin, 'tipo' | 'ordem' | 'duracao_minutos' | 'ativo'>

export type AulaDetalhe = Aula & {
    paginas: PaginaAulaAdmin[]
}

export type AulaResumo = Aula & {
    paginas: PaginaAulaResumo[]
}

export type TipoPagina = {
    slug: string
    nome: string
    campos_obrigatorios: string[]
}

export type GetTiposPaginaResponse = {
    sucesso: boolean
    tipos: TipoPagina[]
}

export type AulaCriarParams = Omit<Aula, 'id' | 'slug' | 'materia_id'> & {
    paginas: PaginaAulaAdmin[]
}

export type AulaResponse = {
    sucesso: boolean
    aula: AulaDetalhe
}

export type GetAulasParams = {
    busca?: string
    dificuldade?: AulaDificuldade
    ativo?: boolean
    mais_cobrado?: boolean
    materia_id?: string
    pagina?: number
    limite?: number
    ordenar?: 'nome-az' | 'nome-za' | 'recentes' | 'ordem'
}

export type DeleteAulaResponse = {
    sucesso: boolean
    mensagem: string
}

export type GetAulasResponse = {
    sucesso: boolean
    pagina: number
    limite: number
    total_registros: number
    total_paginas: number
    total_paginas_aula: number
    total_publicadas: number
    total_mais_cobradas: number
    aulas: AulaResumo[]
}
