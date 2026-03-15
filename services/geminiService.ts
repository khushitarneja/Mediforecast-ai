
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY || "";

export const analyzeForecastingResults = async (history: any[], prediction: any) => {
  if (!API_KEY) return "AI Analysis requires an API key.";

  const ai = new GoogleGenAI({ apiKey: API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `
        Analyze the following medicine demand forecasting data. 
        Recent History (last 5 weeks): ${JSON.stringify(history.slice(-5))}
        Predicted Demand for Next Month: ${prediction.demand} units
        Shortage Risk: ${prediction.isShortage ? 'HIGH' : 'LOW'}

        Provide a brief expert summary (3 sentences) of the supply chain risk and recommendations for stock optimization.
      `,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Failed to generate AI analysis.";
  }
};
