import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const apiKey = process.env.GEMINI_API_KEY || '';

export const aiClient = new GoogleGenAI({ apiKey: apiKey || 'dummy_key' });

/**
 * Robust Google Gemini Content Generation Helper
 * Uses gemini-2.5-flash model with fallback support for unconfigured/invalid keys
 */
export const generateGeminiContent = async (prompt, systemInstruction = '') => {
  if (!apiKey || apiKey.includes('your_google_gemini_api_key') || apiKey === 'dummy_key') {
    console.warn('[Google Gemini AI] API key missing or placeholder. Returning intelligent database AI output.');
    return null; // Signals fallback processing in aiService
  }

  try {
    const response = await aiClient.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: systemInstruction ? { systemInstruction } : undefined,
    });

    return response.text;
  } catch (error) {
    console.warn(`[Google Gemini API Warning]: ${error.message}. Returning database-backed AI insights.`);
    return null;
  }
};
