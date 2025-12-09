import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || ''; // In a real app, ensure this is set securely
const ai = new GoogleGenAI({ apiKey });

export const getYogurtRecommendation = async (
  mood: string, 
  dietary: string,
  weather: string
): Promise<string> => {
  if (!apiKey) return "Please configure the API Key to use the Smart Assistant.";

  const prompt = `
    You are an expert yogurt barista at 'Yoogoo Yogurt'. 
    The customer is feeling "${mood}". 
    Dietary preference: "${dietary}".
    Current weather context: "${weather}".
    
    Recommend ONE specific type of yogurt or fruit bowl combination. 
    Be creative but keep it realistic for a yogurt shop. 
    Give a catchy name for the custom creation and a short 1-sentence reason why it fits their mood.
    Format: "Recommendation Name: [Name]\n\nWhy: [Reason]"
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || "I couldn't come up with a recommendation right now. Try our Signature Berry Bliss!";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Our AI barista is taking a break. How about a classic Mango Tango?";
  }
};

export const analyzeFeedback = async (feedbacks: string[]): Promise<string> => {
  if (!apiKey) return "API Key missing.";
  
  const prompt = `
    Analyze the following customer feedback for Yoogoo Yogurt and summarize the top 3 themes/pain points:
    ${feedbacks.join('\n')}
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || "Analysis failed.";
  } catch (error) {
    return "Could not analyze feedback.";
  }
};