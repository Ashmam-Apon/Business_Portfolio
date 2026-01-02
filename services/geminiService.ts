import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';

// Initialize only if key exists to avoid immediate crash, though functionality will require it.
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const generateContent = async (prompt: string, context: string): Promise<string> => {
  if (!ai) {
    throw new Error("Gemini API Key is missing. Please check your environment variables.");
  }

  try {
    const fullPrompt = `
      Context: ${context}
      Task: ${prompt}
      
      Please provide a professional, polished response suitable for a business portfolio website. 
      Keep it concise and engaging. Return ONLY the content text, no markdown code blocks unless requested.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: fullPrompt,
    });

    return response.text || "No content generated.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error generating content. Please try again.";
  }
};
