import { requestAuthJson } from "./api"

import type {
    GetConfiguracoesAutenticacaoResponse,
    GetConfiguracoesGeraisResponse,
    LogoTipo,
    PatchConfiguracoesAutenticacaoParams,
    PatchConfiguracoesAutenticacaoResponse,
    PatchConfiguracoesGeraisParams,
    PatchConfiguracoesGeraisResponse,
    PostEnviarLogoResponse,
} from "../types/configuracoes"

const API_CONFIGURACOES_PREFIX = "/admin/configuracoes"

// gerais
export function getConfiguracoesGerais(): Promise<GetConfiguracoesGeraisResponse> {
    return requestAuthJson<GetConfiguracoesGeraisResponse>(`${API_CONFIGURACOES_PREFIX}/gerais`, {
        method: "GET",
        headers: { "Content-Type": "application/json" }
    })
}

export function patchConfiguracoesGerais(params: PatchConfiguracoesGeraisParams) {
    return requestAuthJson<PatchConfiguracoesGeraisResponse>(`${API_CONFIGURACOES_PREFIX}/gerais`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(params)
    })
}

export function enviarLogo(arquivo: File, tipo: LogoTipo) {
    const formData = new FormData()
    formData.append("arquivo", arquivo)
    formData.append("tipo", tipo)

    // sem Content-Type explícito: o fetch define o boundary do multipart/form-data automaticamente
    return requestAuthJson<PostEnviarLogoResponse>(`${API_CONFIGURACOES_PREFIX}/gerais/logo`, {
        method: "POST",
        body: formData
    })
}

// autenticacao
export function getConfiguracoesAutenticacao(): Promise<GetConfiguracoesAutenticacaoResponse> {
    return requestAuthJson<GetConfiguracoesAutenticacaoResponse>(`${API_CONFIGURACOES_PREFIX}/autenticacao`, {
        method: "GET",
        headers: { "Content-Type": "application/json" }
    })
}

export function patchConfiguracoesAutenticacao(params: PatchConfiguracoesAutenticacaoParams) {
    return requestAuthJson<PatchConfiguracoesAutenticacaoResponse>(`${API_CONFIGURACOES_PREFIX}/autenticacao`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(params)
    })
}
