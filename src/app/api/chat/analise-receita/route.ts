import { NextRequest, NextResponse } from "next/server";
import { analyzeRecipe } from "../../../../../lib/openai";

export async function POST(request: NextRequest) {
  try {
    const { texto } = await request.json();

    if (!texto || typeof texto !== "string") {
      return NextResponse.json(
        { error: "Texto da receita é obrigatório" },
        { status: 400 }
      );
    }

    const result = await analyzeRecipe(texto);
    return NextResponse.json(result);
  } catch (error) {
    console.error("Erro na análise de receita:", error);
    return NextResponse.json(
      { error: "Erro interno do servidor" },
      { status: 500 }
    );
  }
}
