export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
}

export interface ChatAnalysisRequest {
  texto: string;
}

export interface ExamAnalysisRequest {
  exameBase64?: string;
  mockId?: string;
}

export interface AnalysisResponse {
  resposta: string;
}

export interface ChatItem {
  id: string;
  titulo: string;
  data: string;
  status: "aberto" | "concluído";
}

export interface ChatMessage {
  tipo: "user" | "assistant";
  conteudo: string;
  timestamp: string;
}

export interface ChatDetail {
  id: string;
  titulo: string;
  mensagens: ChatMessage[];
}
