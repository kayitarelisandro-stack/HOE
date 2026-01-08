
import { GoogleGenAI, Type } from "@google/genai";
import { Product } from "../types";

export const getAIRecommendation = async (
  userMessage: string,
  availableProducts: Product[]
): Promise<{ explanation: string; suggestedProductIds: string[] }> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const productContext = availableProducts.map(p => ({
    id: p.id,
    name: p.name,
    brand: p.brand,
    price: p.price,
    ram: p.ram,
    storage: p.storage,
    screen: p.screenSize,
    description: p.description
  }));

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `System: Elite Hardware Advisor for Home of Electronics Rwanda.
      Task: Provide ultra-fast, professional reviews and matches. Highlight RAM and Storage benefits specifically.
      Context: User is asking "${userMessage}".
      Catalog: ${JSON.stringify(productContext)}.
      Output: Sophisticated advice helping them choose quickly.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            explanation: { type: Type.STRING, description: 'Concise expert recommendation' },
            suggestedProductIds: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ["explanation", "suggestedProductIds"]
        }
      }
    });

    const text = response.text || "{}";
    return JSON.parse(text.trim());
  } catch (e: any) {
    console.error("AI Error:", e);
    if (e.message?.includes("Requested entity was not found") || e.message?.includes("API key")) {
      throw new Error("KEY_NOT_FOUND");
    }
    return { 
      explanation: "I'm optimizing my inventory database. Please chat with our specialists on WhatsApp for instant assistance.", 
      suggestedProductIds: [] 
    };
  }
};
