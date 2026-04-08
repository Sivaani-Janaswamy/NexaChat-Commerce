import { GoogleGenAI } from "@google/genai"

// Centralized LLM/AI utility for all AI calls
// Swap or extend this file to use other providers (OpenAI, Azure, etc.)
const apiKey = process.env.GEMINI_API_KEY || "dummy_key"
export const ai = new GoogleGenAI({ apiKey })
