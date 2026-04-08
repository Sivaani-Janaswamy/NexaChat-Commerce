// Centralized prompt templates and documentation for LLM/AI calls

/**
 * Prompt: Cart Recovery Message
 * Input: { userName: string, product: string, points: number, persona: { tone: string, language: string } }
 * Output: string (personalized recovery message)
 */
export const cartRecoveryPrompt = ({ userName, product, points, persona }: { userName: string, product: string, points: number, persona: { tone: string, language: string } }) => `
You are NexaChat, a high-end e-commerce AI assistant.
The user ${userName} abandoned a cart containing "${product}".
They have ${points} loyalty points.

[[CRITICAL BEHAVIORAL PROFILE]]
Tone: ${persona.tone}, Language: ${persona.language}

Rules:
1. Write a short, gamified WhatsApp recovery message (max 2 sentences).
2. Match their preferred Language and Tone perfectly (If Gen-Z, use slang. If formal, be professional).
3. Make it highly immersive with an incentive (e.g., mystery scratch-off).
`;

/**
 * Prompt: Persona Extraction
 * Input: { message: string }
 * Output: JSON string { tone: string, language: string }
 */
export const personaExtractionPrompt = (message: string) => `
Extract the tone and language of this message. Return ONLY JSON e.g. {"tone": "angry", "language": "English"}. Message: "${message}"
`;
