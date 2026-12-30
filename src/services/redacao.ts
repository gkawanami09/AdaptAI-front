import { requestAuthJson } from "./api"

import type { PostRedacaoEnvioParams, PostRedacaoEnvioResponse } from "../types/redacao"

const API_REDACAO_TEMAS_PREFIX = "/aluno/redacao/temas"

export function enviarRedacao(slug: string, texto: string): Promise<PostRedacaoEnvioResponse> {
    const params: PostRedacaoEnvioParams = { texto }
    return requestAuthJson<PostRedacaoEnvioResponse>(`${API_REDACAO_TEMAS_PREFIX}/${slug}/envios`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(params)
    })
}
