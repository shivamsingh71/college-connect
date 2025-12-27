
import { GoogleGenAI, Type } from "@google/genai";
import { User } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getAIAdvice(prompt: string, user?: User) {
  try {
    const systemInstruction = user 
      ? `You are an expert career copilot for College Connect. The user is ${user.name}, a ${user.role} from ${user.college} with skills in ${user.skills?.join(', ')}. Provide concise, actionable advice regarding jobs, skills, or networking. Use markdown for lists.`
      : `You are an expert career copilot. Provide actionable professional advice.`;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("AI Advice Error:", error);
    return "I'm having trouble connecting to my brain right now. Please try again later!";
  }
}

export async function generateAIRCPath(goal: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Generate a structured career roadmap for: ${goal}. Focus on industry-standard skills and milestones.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            description: { type: Type.STRING },
            steps: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  description: { type: Type.STRING }
                },
                required: ["title", "description"]
              }
            }
          },
          required: ["title", "description", "steps"]
        }
      }
    });
    return JSON.parse(response.text);
  } catch (error) {
    console.error("AI Generation Error:", error);
    return null;
  }
}
