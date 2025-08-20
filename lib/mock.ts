import MockAdapter from "axios-mock-adapter";
import { api } from "./api";

// Enable/disable mocking based on environment variable
// Set to "false" to use real OpenAI API, or "true" to use mock responses
const USE_FAKE_API = process.env.NEXT_PUBLIC_USE_FAKE_API !== "false";

let mock: MockAdapter | null = null;

if (USE_FAKE_API) {
  mock = new MockAdapter(api, { delayResponse: 500 });

  // Login endpoint
  mock.onPost("/login").reply((config) => {
    const { username, password } = JSON.parse(config.data);
    if (username === "admin" && password === "1234") {
      return [200, { token: "fake-jwt-token-farmdu-ia-2025" }];
    }
    return [401, { error: "Credenciais inválidas" }];
  });

  // NOTA: Análise de receitas e exames sempre usam OpenAI API
  // Estes endpoints passam direto para a API real sem interceptação
  mock.onPost("/api/chat/analise-receita").passThrough();
  mock.onPost("/api/chat/analise-exame").passThrough();

  // Dashboard - Lista de chats
  mock.onGet("/chat/list").reply(200, [
    {
      id: "1",
      titulo: "Receita - Finasterida 1mg",
      data: "2025-01-03",
      status: "aberto",
    },
    {
      id: "2",
      titulo: "Exame - Hemograma Completo",
      data: "2025-01-02",
      status: "concluído",
    },
    {
      id: "3",
      titulo: "Receita - Omeprazol 20mg",
      data: "2025-01-01",
      status: "concluído",
    },
    {
      id: "4",
      titulo: "Exame - Perfil Lipídico",
      data: "2024-12-30",
      status: "aberto",
    },
  ]);

  // Chat específico por ID
  mock.onGet(/\/chat\/\d+/).reply((config) => {
    const id = config.url?.split("/").pop();
    return [
      200,
      {
        id,
        titulo: `Chat ${id}`,
        mensagens: [
          {
            tipo: "user",
            conteudo: "Olá, preciso de ajuda com uma receita.",
            timestamp: "2025-01-03T10:00:00Z",
          },
          {
            tipo: "assistant",
            conteudo:
              "Olá! Posso ajudar você com a análise da receita. Por favor, digite ou envie a imagem da receita.",
            timestamp: "2025-01-03T10:00:30Z",
          },
        ],
      },
    ];
  });
}

export { mock };
