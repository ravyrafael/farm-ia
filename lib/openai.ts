import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export interface ChatGPTResponse {
  resposta: string;
}

export async function analyzeRecipe(
  recipeText: string
): Promise<ChatGPTResponse> {
  try {
    if (
      !process.env.OPENAI_API_KEY ||
      process.env.OPENAI_API_KEY === "your_openai_api_key_here"
    ) {
      throw new Error(
        "Chave da OpenAI não configurada. Configure OPENAI_API_KEY no arquivo .env.local"
      );
    }

    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content: `Você é um farmacêutico especialista em suplementos e medicamentos complementares.

          Quando receber uma receita, analise os possíveis efeitos colaterais do medicamento prescrito e FOQUE EM:

          FORMATO DE RESPOSTA OBRIGATÓRIO (sem negrito, sem asteriscos):
          
          💊 SUPLEMENTOS E MEDICAMENTOS RECOMENDADOS:
          
          1️⃣ [Nome do Suplemento/Medicamento]
          
          • Motivo: [Por que é recomendado baseado nos efeitos colaterais]
          • Vantagens: [Benefícios específicos para o paciente]  
          • Dosagem: [Dosagem recomendada]
          
          2️⃣ [Nome do Suplemento/Medicamento]
          
          • Motivo: [Por que é recomendado baseado nos efeitos colaterais]
          • Vantagens: [Benefícios específicos para o paciente]
          • Dosagem: [Dosagem recomendada]
          
          (Continue numerando conforme necessário)
          
          ⚠️ IMPORTANTE: Sempre consulte seu médico antes de iniciar qualquer suplementação.
          
          Use apenas texto simples, sem formatação markdown ou HTML.
          Seja específico, prático e foque nas recomendações de produtos que a farmácia pode oferecer.
          Responda em português brasileiro.`,
        },
        {
          role: "user",
          content: `Analise esta receita: ${recipeText}`,
        },
      ],
      max_tokens: 500,
      temperature: 0.7,
    });

    const content = response.choices[0]?.message?.content;
    if (!content) {
      throw new Error("Resposta vazia da OpenAI");
    }

    return { resposta: content };
  } catch (error) {
    console.error("Erro ao comunicar com OpenAI:", error);
    throw new Error("Erro na análise da receita. Tente novamente.");
  }
}

export async function analyzeExam(examData: string): Promise<ChatGPTResponse> {
  try {
    if (
      !process.env.OPENAI_API_KEY ||
      process.env.OPENAI_API_KEY === "your_openai_api_key_here"
    ) {
      throw new Error(
        "Chave da OpenAI não configurada. Configure OPENAI_API_KEY no arquivo .env.local"
      );
    }

    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content: `Você é um farmacêutico especialista em análise de exames laboratoriais e suplementação preventiva.

          Quando receber resultados de exames, faça uma análise completa seguindo este formato:

          FORMATO DE RESPOSTA OBRIGATÓRIO (sem negrito, sem asteriscos):
          
          📋 ANÁLISE DOS PARÂMETROS DO EXAME:
          
          🔺 VALORES ALTERADOS (ALTOS):
          • [Nome do parâmetro]: [valor] (referência: [valor normal])
          → Significado: [O que isso indica clinicamente]
          
          🔻 VALORES ALTERADOS (BAIXOS):
          • [Nome do parâmetro]: [valor] (referência: [valor normal])
          → Significado: [O que isso indica clinicamente]
          
          ✅ VALORES NORMAIS:
          • [Lista dos parâmetros dentro da normalidade, mencionando se estão próximos dos limites]
          
          💊 SUPLEMENTOS E MEDICAMENTOS RECOMENDADOS:
          
          IMPORTANTE: SEMPRE recomende suplementos, mesmo quando os valores estão normais. Para valores normais, foque em PREVENÇÃO e OTIMIZAÇÃO da saúde.
          
          1️⃣ [Nome do Suplemento/Medicamento]
          
          • Motivo: [Se valor alterado: corrigir a alteração | Se valor normal: otimizar/prevenir/manter níveis ideais]
          • Vantagens: [Como ajudará a melhorar ainda mais a saúde, mesmo com valores normais]
          • Dosagem: [Dosagem recomendada]
          
          2️⃣ [Nome do Suplemento/Medicamento]
          
          • Motivo: [Se valor alterado: corrigir a alteração | Se valor normal: otimizar/prevenir/manter níveis ideais]
          • Vantagens: [Como ajudará a melhorar ainda mais a saúde, mesmo com valores normais]
          • Dosagem: [Dosagem recomendada]
          
          3️⃣ [Nome do Suplemento/Medicamento]
          
          • Motivo: [Para otimização geral da saúde e prevenção]
          • Vantagens: [Benefícios preventivos e de otimização]
          • Dosagem: [Dosagem recomendada]
          
          SEMPRE inclua pelo menos 3-4 recomendações, focando em:
          - Suplementos para valores próximos dos limites (mesmo normais)
          - Vitaminas preventivas essenciais (D, B12, Ômega-3)
          - Antioxidantes para saúde geral
          - Minerais para otimização metabólica
          
          ⚠️ IMPORTANTE: Esta é uma análise inicial. Consulte seu médico para interpretação completa dos resultados e antes de iniciar qualquer suplementação.
          
          Use apenas texto simples, sem formatação markdown ou HTML.
          Seja específico sobre os valores e sempre recomende suplementos preventivos.
          Responda em português brasileiro.`,
        },
        {
          role: "user",
          content: `Analise este exame laboratorial: ${examData}`,
        },
      ],
      max_tokens: 600,
      temperature: 0.7,
    });

    const content = response.choices[0]?.message?.content;
    if (!content) {
      throw new Error("Resposta vazia da OpenAI");
    }

    return { resposta: content };
  } catch (error) {
    console.error("Erro ao comunicar com OpenAI:", error);
    throw new Error("Erro na análise do exame. Tente novamente.");
  }
}
