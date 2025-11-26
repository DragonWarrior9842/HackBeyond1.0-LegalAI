import { pipeline } from '@xenova/transformers';

// Singleton to hold the pipeline
let extractor: any = null;

export async function getEmbedding(text: string) {
    if (!extractor) {
        // Load the model. 'feature-extraction' is the task for embeddings.
        // 'Xenova/all-MiniLM-L6-v2' is a small, fast, and high-quality model.
        extractor = await pipeline('feature-extraction', 'Xenova/all-MiniLM-L6-v2');
    }

    // Generate embedding
    const output = await extractor(text, { pooling: 'mean', normalize: true });

    // Convert Tensor to plain array
    return Array.from(output.data);
}

export function cosineSimilarity(vecA: number[], vecB: number[]) {
    let dotProduct = 0;
    let normA = 0;
    let normB = 0;
    for (let i = 0; i < vecA.length; i++) {
        dotProduct += vecA[i] * vecB[i];
        normA += vecA[i] * vecA[i];
        normB += vecB[i] * vecB[i];
    }
    return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
}
