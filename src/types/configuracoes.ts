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
