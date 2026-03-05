import { NextRequest, NextResponse } from "next/server";
import { cleanAIResponse } from "@/lib/helpers";

const API_KEY = process.env.GEMINI_API_KEY || "";

export async function POST(request: NextRequest) {
  try {
    const { planDuration, mealFrequency, preferences } = await request.json();

    const systemPrompt = `Anda adalah ahli gizi profesional Jagoresep. Buat meal plan detail untuk ${planDuration} hari.
      Frekuensi makan: ${mealFrequency}.
      WAJIB: Setiap meal HARUS memiliki list "ingredients" LENGKAP dengan quantity (number) dan unit (string), serta "estimatedPrice" (number).
      WAJIB: Kunci JSON untuk setiap day: "day" (number), "dailyPower" (obj {kcal, protein, carbs}), "meals" (array).
      WAJIB: Kunci JSON untuk setiap meal: "title", "calories" (number), "timeLabel", "cookingTime", "nutritionFacts" (obj), "ingredients" (array of {name, quantity, unit, substitution, estimatedPrice}), "instructions" (array of string).
      Gunakan Bahasa Indonesia Baku (Informasi Nutrisi).
      Output JSON ARRAY murni.`;

    const userPrompt = `Planner: ${planDuration} hari. Frekuensi: ${mealFrequency}. Target: ${preferences.calorieTarget || "Normal"}. Goal: ${preferences.dietGoal}, Pantangan: ${preferences.avoidedIngredients || "Tidak ada"}.`;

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
    const planner = cleanAIResponse(resultText);

    return NextResponse.json({ planner });
  } catch (error: unknown) {
    console.error("Generate planner error:", error);
    return NextResponse.json(
      { error: "Gagal menyusun jadwal. Coba lagi." },
      { status: 500 },
    );
  }
}
