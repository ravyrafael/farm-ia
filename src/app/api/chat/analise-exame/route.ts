import { NextRequest, NextResponse } from "next/server";
import { analyzeExam } from "../../../../../lib/openai";
import {
  extractTextFromImage,
  extractTextFromPDF,
} from "../../../../../lib/ocr";

export async function POST(request: NextRequest) {
  try {
    const contentType = request.headers.get("content-type");
    let examText = "";

    if (contentType?.includes("multipart/form-data")) {
      // Processar upload de arquivo real
      const formData = await request.formData();
      const file = formData.get("file") as File;

      if (file) {
        console.log(`Processando arquivo: ${file.name}, tipo: ${file.type}`);

        const buffer = Buffer.from(await file.arrayBuffer());

        try {
          let ocrResult;

          if (file.type.startsWith("image/")) {
            ocrResult = await extractTextFromImage(buffer);
          } else if (file.type === "application/pdf") {
            ocrResult = await extractTextFromPDF(buffer);
          } else {
            throw new Error("Tipo de arquivo não suportado");
          }

          examText = ocrResult.text;
          console.log(
            `OCR concluído com ${ocrResult.confidence}% de confiança`
          );

          if (!examText || examText.length < 10) {
            throw new Error(
              "Não foi possível extrair texto suficiente do arquivo"
            );
          }
        } catch (ocrError) {
          console.error("Erro no OCR:", ocrError);
          return NextResponse.json(
            {
              error:
                "Erro ao processar o arquivo. Tente uma imagem mais clara ou um PDF com texto legível.",
            },
            { status: 400 }
          );
        }
      }
    } else {
      // Fallback para dados JSON (modo mock)
      const { exameBase64, mockId } = await request.json();

      if (exameBase64) {
        // Simular OCR de base64 (implementação futura)
        examText = "Exame laboratorial enviado (simulação de OCR de base64)";
      } else if (mockId) {
        // Simular diferentes tipos de exames baseado no mockId com valores de referência
        const examTypes = [
          `HEMOGRAMA COMPLETO:
        • Hemácias: 4.6 mi/µL (referência: 4.5-5.5 mi/µL)
        • Leucócitos: 7.500/µL (referência: 4.000-11.000/µL)
        • Plaquetas: 280.000/µL (referência: 150.000-450.000/µL)
        • Hemoglobina: 12.2 g/dL (referência: 12.0-16.0 g/dL)
        • Hematócrito: 37% (referência: 36-46%)
        • Ferritina: 20 ng/mL (referência: 15-150 ng/mL)`,

          `PERFIL LIPÍDICO:
        • Colesterol Total: 240 mg/dL (referência: < 200 mg/dL)
        • LDL: 160 mg/dL (referência: < 100 mg/dL)
        • HDL: 35 mg/dL (referência: > 40 mg/dL)
        • Triglicerídeos: 220 mg/dL (referência: < 150 mg/dL)`,

          `VITAMINAS E MINERAIS:
        • Vitamina D 25(OH): 18 ng/mL (referência: 30-100 ng/mL)
        • Vitamina B12: 150 pg/mL (referência: 200-900 pg/mL)
        • Ácido Fólico: 3 ng/mL (referência: 3-17 ng/mL)
        • Ferro sérico: 45 µg/dL (referência: 60-170 µg/dL)
        • Ferritina: 8 ng/mL (referência: 15-150 ng/mL)`,

          `GLICEMIA E DIABETES:
        • Glicose jejum: 115 mg/dL (referência: 70-99 mg/dL)
        • Hemoglobina glicada: 6.2% (referência: < 5.7%)
        • Insulina: 25 µU/mL (referência: 2-20 µU/mL)`,

          `FUNÇÃO RENAL:
        • Creatinina: 1.4 mg/dL (referência: 0.7-1.3 mg/dL)
        • Ureia: 55 mg/dL (referência: 10-50 mg/dL)
        • Ácido úrico: 8.5 mg/dL (referência: 3.5-7.2 mg/dL)
        • TFG: 65 mL/min (referência: > 90 mL/min)`,
        ];
        examText = examTypes[Math.floor(Math.random() * examTypes.length)];
      } else {
        return NextResponse.json(
          { error: "Dados do exame são obrigatórios" },
          { status: 400 }
        );
      }
    }

    if (!examText) {
      return NextResponse.json(
        { error: "Não foi possível extrair dados do exame" },
        { status: 400 }
      );
    }

    const result = await analyzeExam(examText);
    return NextResponse.json(result);
  } catch (error) {
    console.error("Erro na análise de exame:", error);
    return NextResponse.json(
      { error: "Erro interno do servidor" },
      { status: 500 }
    );
  }
}
