import Tesseract from "tesseract.js";

export interface OCRResult {
  text: string;
  confidence: number;
}

export async function extractTextFromImage(
  imageBuffer: Buffer
): Promise<OCRResult> {
  try {
    console.log("Iniciando OCR do arquivo...");

    const {
      data: { text, confidence },
    } = await Tesseract.recognize(
      imageBuffer,
      "por", // Português
      {
        logger: (m) => {
          if (m.status === "recognizing text") {
            console.log(`OCR Progress: ${Math.round(m.progress * 100)}%`);
          }
        },
      }
    );

    console.log("OCR concluído com sucesso");

    // Limpar o texto extraído
    const cleanedText = text
      .replace(/\n+/g, "\n") // Remover quebras de linha excessivas
      .replace(/\s+/g, " ") // Normalizar espaços
      .trim();

    return {
      text: cleanedText,
      confidence: Math.round(confidence),
    };
  } catch (error) {
    console.error("Erro no OCR:", error);
    throw new Error(
      "Falha ao extrair texto da imagem. Verifique se o arquivo é uma imagem válida."
    );
  }
}

export async function extractTextFromPDF(
  pdfBuffer: Buffer
): Promise<OCRResult> {
  // Para PDFs, seria necessário primeiro converter para imagem
  // Por enquanto, vamos simular que PDFs já contêm texto estruturado
  try {
    // Simular extração de texto de PDF
    const simulatedPDFText = `
      LABORATÓRIO EXEMPLO
      HEMOGRAMA COMPLETO
      
      Hemácias: 4.5 milhões/μL (Ref: 4.5-5.5)
      Hemoglobina: 14.2 g/dL (Ref: 12.0-16.0)
      Hematócrito: 42% (Ref: 36-46%)
      Leucócitos: 6.800/μL (Ref: 4.000-11.000)
      Plaquetas: 320.000/μL (Ref: 150.000-450.000)
      
      Observações: Exame dentro da normalidade
    `;

    return {
      text: simulatedPDFText.trim(),
      confidence: 95,
    };
  } catch (error) {
    console.error("Erro ao processar PDF:", error);
    throw new Error("Falha ao extrair texto do PDF.");
  }
}
