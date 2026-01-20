
import { GoogleGenAI } from "@google/genai";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const askUnionAssistant = async (question: string, userDept: string, userRole: string) => {
  const ai = getAI();
  const prompt = `
    En tant qu'assistant virtuel du syndicat pour l'entreprise G1, réponds à la question suivante : "${question}".
    L'utilisateur appartient au département "${userDept}" et a le rôle "${userRole}".
    Ta réponse doit être professionnelle, encourageante et axée sur les droits des travailleurs et la sécurité au travail.
    Sois concis et utilise un ton amical.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: "Tu es l'Assistant Syndicat Pro. Tu aides les employés à comprendre leurs droits, les règles de sécurité et les actualités du syndicat.",
        temperature: 0.7,
      }
    });
    return response.text || "Désolé, je ne peux pas répondre pour le moment.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Une erreur est survenue lors de la communication avec l'assistant.";
  }
};
