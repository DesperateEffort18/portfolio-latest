// Shared Gemini setup. The chat API and the indexing script must use the same
// embedding model and dimensions, or Pinecone searches return the wrong results.
import { GoogleGenAI } from '@google/genai';

export const CHAT_MODEL = 'gemini-3.5-flash-lite';
export const EMBEDDING_MODEL = 'gemini-embedding-2';
export const EMBEDDING_DIMENSIONS = 1024;
// Separate from the older OpenAI entries in the same Pinecone index.
export const PINECONE_NAMESPACE = 'gemini';

export const genAI = new GoogleGenAI({ apiKey: process.env.GOOGLE_AI_API_KEY });

// Retry brief outages, rate limits and network errors instead of failing the chat.
export async function withRetry(fn, retries = 2) {
    for (let attempt = 0; ; attempt++) {
        try {
            return await fn();
        } catch (error) {
            const temporary = !error.status || error.status === 429 || error.status >= 500;
            if (!temporary || attempt >= retries) throw error;
            console.warn(`Temporary error, retrying: ${error.message}`);
            await new Promise(resolve => setTimeout(resolve, 1000 * 2 ** attempt));
        }
    }
}

export async function embedText(text) {
    const { embeddings } = await withRetry(() => genAI.models.embedContent({
        model: EMBEDDING_MODEL,
        contents: text,
        config: { outputDimensionality: EMBEDDING_DIMENSIONS }
    }));
    return embeddings[0].values;
}
