"use client";

import { useState, useEffect, useRef, Suspense } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { api } from "../../../lib/api";
import { useAuthStore } from "../../../lib/auth-store";
import type { ChatAnalysisRequest, AnalysisResponse } from "../../../types";

// Function to format message content with better styling for recommendations
function formatMessageContent(content: string) {
  // Check if it's a recommendation message
  if (
    content.includes("💊 SUPLEMENTOS E MEDICAMENTOS RECOMENDADOS:") ||
    content.includes("🔬 SUPLEMENTOS E MEDICAMENTOS RECOMENDADOS:")
  ) {
    const lines = content.split("\n");
    const elements = [];
    const currentSection = null;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();

      if (line.includes("SUPLEMENTOS E MEDICAMENTOS RECOMENDADOS:")) {
        elements.push(
          <div key={i} className="font-semibold text-blue-700 mb-3 text-base">
            {line}
          </div>
        );
      } else if (line.match(/^\d+️⃣/)) {
        // Product name with emoji number
        elements.push(
          <div
            key={i}
            className="font-medium text-gray-800 mt-4 mb-2 text-sm bg-blue-50 p-2 rounded"
          >
            {line}
          </div>
        );
      } else if (line.startsWith("• Motivo:")) {
        elements.push(
          <div key={i} className="ml-4 mb-1">
            <span className="font-medium text-green-700">Motivo:</span>
            <span className="text-gray-700 ml-1">
              {line.replace("• Motivo:", "")}
            </span>
          </div>
        );
      } else if (line.startsWith("• Vantagens:")) {
        elements.push(
          <div key={i} className="ml-4 mb-1">
            <span className="font-medium text-purple-700">Vantagens:</span>
            <span className="text-gray-700 ml-1">
              {line.replace("• Vantagens:", "")}
            </span>
          </div>
        );
      } else if (line.startsWith("• Dosagem:")) {
        elements.push(
          <div key={i} className="ml-4 mb-2">
            <span className="font-medium text-orange-700">Dosagem:</span>
            <span className="text-gray-700 ml-1">
              {line.replace("• Dosagem:", "")}
            </span>
          </div>
        );
      } else if (line.startsWith("⚠️ IMPORTANTE:")) {
        elements.push(
          <div
            key={i}
            className="mt-4 p-3 bg-yellow-50 border-l-4 border-yellow-400 text-yellow-800 text-sm"
          >
            {line}
          </div>
        );
      } else if (line && !line.match(/^\s*$/)) {
        // Regular lines
        elements.push(
          <div key={i} className="text-gray-700 mb-1">
            {line}
          </div>
        );
      }
    }

    return <div>{elements}</div>;
  }

  // For regular messages, return as is
  return <div>{content}</div>;
}

interface Message {
  id: string;
  type: "user" | "assistant";
  content: string;
  timestamp: Date;
}

function ChatPageContent() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      type: "assistant",
      content:
        "Olá! Sou o assistente da FarmDu.IA. Como posso ajudar você hoje? Você pode enviar uma receita ou fazer perguntas sobre medicamentos.",
      timestamp: new Date(),
    },
  ]);
  const [inputText, setInputText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const router = useRouter();
  const { isAuthenticated, logout } = useAuthStore();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
      return;
    }
  }, [isAuthenticated, router]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: inputText.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText("");
    setIsLoading(true);

    try {
      const requestData: ChatAnalysisRequest = {
        texto: inputText.trim(),
      };

      const response = await api.post<AnalysisResponse>(
        "/api/chat/analise-receita",
        requestData
      );

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: "assistant",
        content: response.data.resposta,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error("Erro ao processar a solicitação:", error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: "assistant",
        content:
          "Desculpe, ocorreu um erro ao processar sua solicitação. Tente novamente.",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  if (!isAuthenticated) {
    return <div>Carregando...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <Link
                href="/dashboard"
                className="text-2xl font-bold text-blue-600"
              >
                FarmDu.IA
              </Link>
              <span className="text-gray-600">Chat de Análise</span>
            </div>
            <div className="flex items-center space-x-4">
              <Link
                href="/dashboard"
                className="text-gray-600 hover:text-gray-800 px-3 py-2 rounded-md text-sm font-medium"
              >
                Dashboard
              </Link>
              <Link
                href="/exame"
                className="text-gray-600 hover:text-gray-800 px-3 py-2 rounded-md text-sm font-medium"
              >
                Análise de Exame
              </Link>
              <button
                onClick={handleLogout}
                className="bg-red-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-red-700"
              >
                Sair
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Chat Container */}
      <div className="flex-1 flex flex-col max-w-4xl mx-auto w-full px-4 py-6">
        {/* Messages */}
        <div className="flex-1 overflow-y-auto space-y-4 mb-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${
                message.type === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[70%] rounded-lg px-4 py-2 ${
                  message.type === "user"
                    ? "bg-blue-600 text-white"
                    : "bg-white text-gray-800 shadow-sm border"
                }`}
              >
                <div className="text-sm leading-relaxed">
                  {formatMessageContent(message.content)}
                </div>
                <p
                  className={`text-xs mt-1 ${
                    message.type === "user" ? "text-blue-100" : "text-gray-500"
                  }`}
                >
                  {message.timestamp.toLocaleTimeString("pt-BR", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-white text-gray-800 shadow-sm border rounded-lg px-4 py-2">
                <div className="flex items-center space-x-2">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div
                      className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                      style={{ animationDelay: "0.1s" }}
                    ></div>
                    <div
                      className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                      style={{ animationDelay: "0.2s" }}
                    ></div>
                  </div>
                  <span className="text-sm text-gray-600">Analisando...</span>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Form */}
        <div className="bg-white rounded-lg shadow-sm border p-4">
          <form onSubmit={handleSubmit} className="flex space-x-4">
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Digite sua receita ou faça uma pergunta sobre medicamentos..."
              className="input-custom flex-1 min-h-[60px] p-3 border border-gray-300 rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSubmit(e);
                }
              }}
            />
            <button
              type="submit"
              disabled={!inputText.trim() || isLoading}
              className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Enviar
            </button>
          </form>
          <p className="text-xs text-gray-500 mt-2">
            Pressione Enter para enviar, Shift+Enter para quebra de linha
          </p>
        </div>

        {/* Example Suggestions */}
        <div className="mt-4 bg-white rounded-lg shadow-sm border p-4">
          <h4 className="text-sm font-medium text-gray-700 mb-2">
            Exemplos que você pode testar:
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            <button
              onClick={() =>
                setInputText(
                  "Receita: Cetoconazol creme 2% - aplicar 2x ao dia por 14 dias"
                )
              }
              className="text-left text-sm text-blue-600 hover:text-blue-800 p-2 rounded hover:bg-blue-50"
            >
              • Cetoconazol creme 2%
            </button>
            <button
              onClick={() =>
                setInputText("Receita: Finasterida 1mg - 1 comprimido ao dia")
              }
              className="text-left text-sm text-blue-600 hover:text-blue-800 p-2 rounded hover:bg-blue-50"
            >
              • Finasterida 1mg
            </button>
            <button
              onClick={() =>
                setInputText("Receita: Omeprazol 20mg - em jejum por 30 dias")
              }
              className="text-left text-sm text-blue-600 hover:text-blue-800 p-2 rounded hover:bg-blue-50"
            >
              • Omeprazol 20mg
            </button>
            <button
              onClick={() =>
                setInputText("Qual é a interação entre ibuprofeno e aspirina?")
              }
              className="text-left text-sm text-blue-600 hover:text-blue-800 p-2 rounded hover:bg-blue-50"
            >
              • Interações medicamentosas
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ChatPage() {
  return (
    <Suspense fallback={<div>Carregando...</div>}>
      <ChatPageContent />
    </Suspense>
  );
}
