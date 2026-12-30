export type ChatRole = 'ada' | 'user' | 'system'

export type ChatStatus = 'idle' | 'loading' | 'error' | 'empty'

export type ChatMensagem = {
    id: string
    sender: ChatRole
    texto: string
    timestamp: string
}

export type ChatConversaResumo = {
    id: string
    titulo: string
    atualizadoEm: string
}

export type GetChatConversasResponse = {
    conversas: ChatConversaResumo[]
}

export type GetChatConversaByIdResponse = {
    id: string
    titulo: string
    mensagens: ChatMensagem[]
}

export type PostChatConversaResponse = ChatConversaResumo

export type PostChatMensagemResponse = {
    user: ChatMensagem
    assistant: ChatMensagem
}
