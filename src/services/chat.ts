import { requestAuthJson } from "./api"

import type {
    GetChatConversaByIdResponse,
    GetChatConversasResponse,
    PostChatConversaResponse,
    PostChatMensagemResponse
} from "../types/chat"

const API_CHAT_CONVERSAS_PREFIX = "/aluno/chat/conversas"

export function getChatConversas(): Promise<GetChatConversasResponse> {
    return requestAuthJson<GetChatConversasResponse>(API_CHAT_CONVERSAS_PREFIX, {
        method: "GET",
        headers: { "Content-Type": "application/json" }
    })
}

export function criarChatConversa(): Promise<PostChatConversaResponse> {
    return requestAuthJson<PostChatConversaResponse>(API_CHAT_CONVERSAS_PREFIX, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({})
    })
}

export function getChatConversaById(id: string): Promise<GetChatConversaByIdResponse> {
    return requestAuthJson<GetChatConversaByIdResponse>(`${API_CHAT_CONVERSAS_PREFIX}/${id}`, {
        method: "GET",
        headers: { "Content-Type": "application/json" }
    })
}

export function enviarChatMensagem(conversaId: string, mensagem: string): Promise<PostChatMensagemResponse> {
    return requestAuthJson<PostChatMensagemResponse>(`${API_CHAT_CONVERSAS_PREFIX}/${conversaId}/mensagens`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mensagem })
    })
}
