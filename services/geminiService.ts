
import { GoogleGenAI, Type } from "@google/genai";

// Always use process.env.API_KEY directly as a named parameter.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzePayrollDiscrepancy = async (data: any) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Analyze this payroll data for potential errors or insights for a Philippine ESL company. 
      Data: ${JSON.stringify(data)}
      Focus on statutory compliance and common ESL booking sync issues.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            insights: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            warnings: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            summary: { type: Type.STRING }
          },
          required: ["insights", "warnings", "summary"]
        }
      }
    });
    // response.text is a getter, not a method. Fallback to empty JSON object if undefined.
    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return null;
  }
};

export const getPayrollAdvice = async (query: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are a PH Payroll Expert. Answer this query about Philippine labor laws or ESL payroll: ${query}`,
      config: {
        thinkingConfig: { thinkingBudget: 0 }
      }
    });
    // response.text is a getter property.
    return response.text;
  } catch (error) {
    return "I'm sorry, I couldn't process that request right now.";
  }
};
