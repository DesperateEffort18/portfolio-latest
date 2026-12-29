// Shared Gemini setup. The chat API and the indexing script must use the same
// embedding model and dimensions, or Pinecone searches return the wrong results.
import { GoogleGenAI } from '@google/genai';

export const CHAT_MODEL = 'gemini-3.5-flash-lite';
export const EMBEDDING_MODEL = 'gemini-embedding-2';
export const EMBEDDING_DIMENSIONS = 1024;

export const genAI = new GoogleGenAI({ apiKey: process.env.GOOGLE_AI_API_KEY });

export async function embedText(text) {
    const { embeddings } = await genAI.models.embedContent({
        model: EMBEDDING_MODEL,
        contents: text,
        config: { outputDimensionality: EMBEDDING_DIMENSIONS }
    });
    return embeddings[0].values;
}
