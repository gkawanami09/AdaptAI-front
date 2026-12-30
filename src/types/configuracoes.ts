export type ConfiguracoesGerais = {
    nome_plataforma: string
    slogan: string
    descricao: string
    logo_url: string | null
    favicon_url: string | null
    idioma: string
    timezone: string
    formato_data: string
    tema: 'claro' | 'escuro' | 'sistema'
}

export type GetConfiguracoesGeraisResponse = {
    sucesso: boolean
    configuracoes: ConfiguracoesGerais
}

export type PatchConfiguracoesGeraisParams = Partial<ConfiguracoesGerais>

export type PatchConfiguracoesGeraisResponse = {
    sucesso: boolean
    mensagem: string
    configuracoes: ConfiguracoesGerais
}

export type LogoTipo = 'logo' | 'favicon'

export type PostEnviarLogoResponse = {
    sucesso: boolean
    mensagem: string
    configuracoes: ConfiguracoesGerais
}

export type ConfiguracoesAutenticacao = {
    tempo_sessao_min: number
    login_google_ativo: boolean
    login_microsoft_ativo: boolean
    autenticacao_dois_fatores_ativo: boolean
    reset_senha_ativo: boolean
    senha_tamanho_minimo: number
    senha_exigir_numero: boolean
    senha_exigir_maiuscula: boolean
    senha_exigir_caractere_especial: boolean
}

export type GetConfiguracoesAutenticacaoResponse = {
    sucesso: boolean
    configuracoes: ConfiguracoesAutenticacao
}

export type PatchConfiguracoesAutenticacaoParams = Partial<ConfiguracoesAutenticacao>

export type PatchConfiguracoesAutenticacaoResponse = {
    sucesso: boolean
    mensagem: string
    configuracoes: ConfiguracoesAutenticacao
}
