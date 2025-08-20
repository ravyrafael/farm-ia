"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { api } from "../../../lib/api";
import { useAuthStore } from "../../../lib/auth-store";
import type { ExamAnalysisRequest, AnalysisResponse } from "../../../types";

// Function to format analysis result with better styling for recommendations
function formatAnalysisResult(content: string) {
  // Check if it's an analysis message
  if (
    content.includes("💊 SUPLEMENTOS E MEDICAMENTOS RECOMENDADOS:") ||
    content.includes("🔬 SUPLEMENTOS E MEDICAMENTOS RECOMENDADOS:") ||
    content.includes("📋 ANÁLISE DOS PARÂMETROS DO EXAME:")
  ) {
    const lines = content.split("\n");
    const elements = [];

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();

      // Analysis sections
      if (line.includes("📋 ANÁLISE DOS PARÂMETROS DO EXAME:")) {
        elements.push(
          <div key={i} className="font-semibold text-blue-700 mb-3 text-lg">
            {line}
          </div>
        );
      } else if (line.includes("🔺 VALORES ALTERADOS (ALTOS):")) {
        elements.push(
          <div
            key={i}
            className="font-semibold text-red-600 mt-4 mb-2 text-base"
          >
            {line}
          </div>
        );
      } else if (line.includes("🔻 VALORES ALTERADOS (BAIXOS):")) {
        elements.push(
          <div
            key={i}
            className="font-semibold text-orange-600 mt-4 mb-2 text-base"
          >
            {line}
          </div>
        );
      } else if (line.includes("✅ VALORES NORMAIS:")) {
        elements.push(
          <div
            key={i}
            className="font-semibold text-green-600 mt-4 mb-2 text-base"
          >
            {line}
          </div>
        );
      } else if (line.includes("SUPLEMENTOS E MEDICAMENTOS RECOMENDADOS:")) {
        elements.push(
          <div
            key={i}
            className="font-semibold text-blue-700 mt-6 mb-3 text-base border-t pt-4"
          >
            {line}
          </div>
        );
      }
      // Parameter analysis lines
      else if (
        line.startsWith("• ") &&
        line.includes(":") &&
        line.includes("(referência:")
      ) {
        elements.push(
          <div key={i} className="ml-4 mb-2 p-2 bg-gray-50 rounded text-sm">
            <span className="font-medium text-gray-800">{line}</span>
          </div>
        );
      } else if (line.startsWith("→ Significado:")) {
        elements.push(
          <div key={i} className="ml-8 mb-3 text-sm text-gray-600 italic">
            {line.replace("→ Significado:", "Significado:")}
          </div>
        );
      }
      // Supplement recommendations
      else if (line.match(/^\d+️⃣/)) {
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
        // Regular lines - for values in lists
        if (line.startsWith("• ")) {
          elements.push(
            <div key={i} className="ml-4 mb-1 text-gray-700">
              {line}
            </div>
          );
        } else {
          elements.push(
            <div key={i} className="text-gray-700 mb-1">
              {line}
            </div>
          );
        }
      }
    }

    return <div>{elements}</div>;
  }

  // For regular messages, return as is with line breaks preserved
  return (
    <div>
      {content.split("\n").map((line, index) => (
        <div key={index} className="mb-1">
          {line || "\u00A0"}
        </div>
      ))}
    </div>
  );
}

export default function ExamePage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [analysisResult, setAnalysisResult] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);
  const [dragOver, setDragOver] = useState(false);

  const router = useRouter();
  const { isAuthenticated, logout } = useAuthStore();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
      return;
    }
  }, [isAuthenticated, router]);

  const handleFileSelect = (file: File) => {
    console.log("handleFileSelect chamado com arquivo:", file);
    const allowedTypes = [
      "application/pdf",
      "image/jpeg",
      "image/png",
      "image/jpg",
    ];
    const maxSize = 10 * 1024 * 1024; // 10MB

    if (!allowedTypes.includes(file.type)) {
      console.log("Tipo não permitido:", file.type);
      alert("Tipo de arquivo não suportado. Use PDF, JPG, JPEG ou PNG.");
      return;
    }

    if (file.size > maxSize) {
      console.log("Arquivo muito grande:", file.size);
      alert("Arquivo muito grande. O tamanho máximo é 10MB.");
      return;
    }

    console.log("Arquivo aceito, definindo selectedFile");
    setSelectedFile(file);
    setAnalysisResult("");
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    console.log("handleFileChange chamado", e.target.files);
    const file = e.target.files?.[0];
    if (file) {
      console.log("Arquivo selecionado:", file.name, file.type, file.size);
      handleFileSelect(file);
    } else {
      console.log("Nenhum arquivo selecionado");
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragOver(false);

    const file = e.dataTransfer.files[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragOver(false);
  };

  const handleAnalyze = async () => {
    if (!selectedFile) {
      console.log("Nenhum arquivo selecionado para análise");
      return;
    }

    console.log("Iniciando análise do arquivo:", selectedFile.name);
    setIsLoading(true);
    try {
      // Criar FormData para enviar o arquivo real
      const formData = new FormData();
      formData.append("file", selectedFile);
      console.log("FormData criado, enviando requisição...");

      // Usar fetch diretamente para multipart/form-data
      const response = await fetch("/api/chat/analise-exame", {
        method: "POST",
        body: formData,
      });

      console.log("Resposta recebida, status:", response.status);

      if (!response.ok) {
        const errorData = await response.json();
        console.error("Erro na resposta:", errorData);
        throw new Error(errorData.error || "Erro ao processar o arquivo");
      }

      const data = await response.json();
      console.log("Dados da análise recebidos:", data);
      setAnalysisResult(data.resposta);
    } catch (error) {
      console.error("Erro na análise:", error);
      const errorMessage =
        error instanceof Error ? error.message : "Tente novamente.";
      setAnalysisResult(`Erro ao analisar o exame: ${errorMessage}`);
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
    <div className="min-h-screen bg-gray-50">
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
              <span className="text-gray-600">Análise de Exames</span>
            </div>
            <div className="flex items-center space-x-4">
              <Link
                href="/dashboard"
                className="text-gray-600 hover:text-gray-800 px-3 py-2 rounded-md text-sm font-medium"
              >
                Dashboard
              </Link>
              <Link
                href="/chat"
                className="text-gray-600 hover:text-gray-800 px-3 py-2 rounded-md text-sm font-medium"
              >
                Chat de Receitas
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

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-6">
            Análise Inteligente de Exames
          </h1>

          <p className="text-gray-600 mb-8">
            Envie o arquivo do seu exame laboratorial e nossa IA irá analisar os
            resultados, identificar possíveis deficiências e recomendar
            suplementos adequados.
          </p>

          {/* File Upload Area */}
          <div className="mb-8">
            <div
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                dragOver
                  ? "border-blue-400 bg-blue-50"
                  : selectedFile
                  ? "border-green-400 bg-green-50"
                  : "border-gray-300 hover:border-gray-400"
              }`}
            >
              {selectedFile ? (
                <div className="space-y-4">
                  <div className="text-green-600">
                    <svg
                      className="w-12 h-12 mx-auto mb-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-gray-900">
                      Arquivo Selecionado
                    </h3>
                    <p className="text-sm text-gray-600">{selectedFile.name}</p>
                    <p className="text-sm text-gray-500">
                      {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                  <button
                    onClick={() => setSelectedFile(null)}
                    className="text-sm text-red-600 hover:text-red-700"
                  >
                    Remover arquivo
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="text-gray-400">
                    <svg
                      className="w-12 h-12 mx-auto mb-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-gray-900">
                      Arraste e solte seu exame aqui
                    </h3>
                    <p className="text-sm text-gray-600">
                      ou clique para selecionar
                    </p>
                  </div>
                  <div className="text-xs text-gray-500">
                    Suportamos PDF, JPG, JPEG, PNG (máx. 10MB)
                  </div>
                </div>
              )}

              <input
                type="file"
                onChange={handleFileChange}
                accept=".pdf,.jpg,.jpeg,.png"
                className="hidden"
                id="file-upload"
              />

              {!selectedFile && (
                <label
                  htmlFor="file-upload"
                  className="mt-4 inline-block bg-blue-600 text-white px-6 py-2 rounded-md cursor-pointer hover:bg-blue-700"
                >
                  Selecionar Arquivo
                </label>
              )}
            </div>
          </div>

          {/* Analyze Button */}
          {selectedFile && (
            <div className="mb-8 text-center">
              <button
                onClick={handleAnalyze}
                disabled={isLoading}
                className="bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <div className="flex items-center">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                    Analisando...
                  </div>
                ) : (
                  "Analisar Exame"
                )}
              </button>
            </div>
          )}

          {/* Analysis Result */}
          {analysisResult && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-blue-900 mb-4">
                Resultado da Análise
              </h3>
              <div className="text-blue-800 leading-relaxed">
                {formatAnalysisResult(analysisResult)}
              </div>
            </div>
          )}

          {/* Information Section */}
          <div className="mt-8 bg-gray-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Tipos de Exames Suportados
            </h3>
            <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-600">
              <div>
                <h4 className="font-medium text-gray-900 mb-2">
                  Exames de Sangue
                </h4>
                <ul className="space-y-1">
                  <li>• Hemograma completo</li>
                  <li>• Perfil lipídico</li>
                  <li>• Glicemia de jejum</li>
                  <li>• Função renal e hepática</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-2">
                  Vitaminas e Minerais
                </h4>
                <ul className="space-y-1">
                  <li>• Vitamina D</li>
                  <li>• Vitamina B12</li>
                  <li>• Ferro e ferritina</li>
                  <li>• Magnésio e zinco</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
