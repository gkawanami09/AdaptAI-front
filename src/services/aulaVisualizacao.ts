import { requestAuthJson } from "./api"

import type {
    GetAulaVisualizacaoResponse,
    PatchPaginaAulaParams,
    PatchPaginaAulaResponse,
} from "../types/aulaVisualizacao"

const API_AULA_VISUALIZACAO_PREFIX = "/aluno/aulas"

export function getAula(slug: string): Promise<GetAulaVisualizacaoResponse> {
    return requestAuthJson<GetAulaVisualizacaoResponse>(`${API_AULA_VISUALIZACAO_PREFIX}/${slug}`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }
    })
}

export function atualizarPaginaAula(slug: string, paginaId: string, params: PatchPaginaAulaParams): Promise<PatchPaginaAulaResponse> {
    return requestAuthJson<PatchPaginaAulaResponse>(`${API_AULA_VISUALIZACAO_PREFIX}/${slug}/paginas/${paginaId}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(params)
    })
}
