import type { AchievementRarity } from '../components/cards/AchievementCard'

export type UsuarioCargo = 'aluno' | 'professor' | 'admin'
// pendente = ainda não confirmou o e-mail
export type UsuarioStatus = 'ativo' | 'suspenso' | 'banido' | 'pendente'

export type UsuarioResumo = {
    id: string
    nome: string
    email: string
    avatar_url: string | null
    cargo: UsuarioCargo
    status: UsuarioStatus
    ofensiva_atual: number
    xp: number
    ultimo_acesso: string | null
    nivel: number
    escola: string | null
    ano_enem: string | null
}

export type GetUsuariosParams = {
    busca?: string
    cargo?: UsuarioCargo
    status?: UsuarioStatus
    ofensiva_min?: number
    ordenar?: 'nome-az' | 'nome-za' | 'recentes' | 'xp-desc'
    pagina?: number
    limite?: number
}

export type GetUsuariosResponse = {
    sucesso: boolean
    pagina: number
    limite: number
    total_paginas: number
    total_usuarios: number
    total_ativos: number
    total_suspensos: number
    ofensiva_media: number
    usuarios: UsuarioResumo[]
}

export type UsuarioDetalhe = UsuarioResumo & {
    criado_em: string
    email_verificado: boolean
    maior_ofensiva: number
    questoes_respondidas: number
    taxa_acerto: number
    tempo_estudo_min: number
    listas_concluidas: number
    provas_realizadas: number
}

export type GetUsuarioResponse = {
    sucesso: boolean
    usuario: UsuarioDetalhe
}

export type PatchUsuarioParams = {
    nome?: string
    email?: string
    cargo?: UsuarioCargo
    status?: 'ativo' | 'inativo'
}

export type PatchUsuarioResponse = {
    sucesso: boolean
    mensagem: string
    usuario: UsuarioDetalhe
}

export type PostUsuarioParams = {
    nome: string
    email: string
    cargo: UsuarioCargo
}

export type PostUsuarioResponse = {
    sucesso: boolean
    mensagem: string
    usuario: UsuarioDetalhe
}

export type OfensivaHistoricoPonto = {
    data: string
    ofensiva: number
}

export type GetOfensivaHistoricoResponse = {
    sucesso: boolean
    historico: OfensivaHistoricoPonto[]
}

export type Conquista = {
    id: string
    titulo: string
    descricao: string | null
    icone: string | null
    raridade: AchievementRarity
    xp_recompensa: number
    desbloqueado_em: string
}

export type GetConquistasResponse = {
    sucesso: boolean
    conquistas: Conquista[]
}

export type HistoricoItem = {
    id: string
    tipo: string
    descricao: string | null
    criado_em: string
}

export type GetHistoricoParams = {
    pagina?: number
    limite?: number
}

export type GetHistoricoResponse = {
    sucesso: boolean
    pagina: number
    limite: number
    total_paginas: number
    itens: HistoricoItem[]
}

export type MedidaTipo = 'suspensao' | 'banimento' | 'reativacao' | 'reset_ofensiva'

export type MedidaAdministrativa = {
    id: string
    tipo: MedidaTipo
    motivo: string | null
    duracao_dias: number | null
    administrador: string | null
    criado_em: string
    em_vigor: boolean
}

export type GetMedidasResponse = {
    sucesso: boolean
    medidas: MedidaAdministrativa[]
}

export type PostSuspenderParams = {
    motivo: string
    duracao_dias: number
}

export type PostBanirParams = {
    motivo: string
}

export type PostMedidaResponse = {
    sucesso: boolean
    mensagem: string
    usuario: UsuarioDetalhe
}

export type PostReativarResponse = {
    sucesso: boolean
    mensagem: string
    usuario: UsuarioDetalhe
}

export type PostResetarSenhaResponse = {
    sucesso: boolean
    mensagem: string
}

export type PostResetarOfensivaResponse = {
    sucesso: boolean
    mensagem: string
    usuario: UsuarioDetalhe
}

export type TimelineEvento = {
    id: string
    tipo: string
    titulo: string
    descricao: string
    data: string
}

export type GetTimelineResponse = {
    sucesso: boolean
    eventos: TimelineEvento[]
}
