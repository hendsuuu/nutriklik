import { NextRequest, NextResponse } from "next/server";
import { cleanAIResponse } from "@/lib/helpers";

const API_KEY = process.env.GEMINI_API_KEY || "";

export async function POST(request: NextRequest) {
  try {
    const { ingredientsInput, preferences } = await request.json();

    const systemPrompt = `Anda adalah chef profesional Jagoresep. Ramu 3 menu sehat berbeda.
      WAJIB: Jika user minta BURGER, Anda WAJIB membuatkan resep BURGER versi sehat (patty ayam oat).
      WAJIB: Kunci JSON EXACT: "title", "calories" (number), "nutritionFacts" (obj), "ingredients" (array of {name, quantity, unit, substitution, estimatedPrice}), "instructions" (array of string), "timeLabel", "cookingTime".
      Bahasa Indonesia Baku. 'Informasi Nutrisi' bukan 'Maklumat'.
      Hanya output JSON array murni.`;

    const userPrompt = `Input: ${ingredientsInput || "Kejutan sehat"}. Kalori: ${preferences.calorieTarget || "Sesuai Diet"}. Goal: ${preferences.dietGoal}, Tekstur: ${preferences.texture}, Waktu Makan: ${preferences.mealType}, Durasi Masak: ${preferences.cookingTime}, Alat: ${preferences.equipment}, Budget: ${preferences.budget}, Aktivitas: ${preferences.activityLevel}, Pantangan: ${preferences.avoidedIngredients || "Tidak ada"}`;

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: `${userPrompt}. ${systemPrompt}` }] }],
          generationConfig: { responseMimeType: "application/json" },
        }),
      },
    );

    const data = await res.json();
    const resultText = data.candidates?.[0]?.content?.parts?.[0]?.text || "";
    const recipes = cleanAIResponse(resultText);

    return NextResponse.json({ recipes });
  } catch (error: unknown) {
    console.error("Generate recipes error:", error);
    return NextResponse.json(
      { error: "Gagal mengolah data. Coba lagi." },
      { status: 500 },
    );
  }
}
