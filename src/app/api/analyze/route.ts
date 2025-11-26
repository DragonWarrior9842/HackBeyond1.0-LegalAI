import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { Judgment } from '@prisma/client';
import { getEmbedding, cosineSimilarity } from '@/lib/embeddings';
import fs from 'fs/promises';
import path from 'path';

const VECTORS_FILE = path.join(process.cwd(), 'vectors.json');

export async function POST(request: Request) {
    try {
        const { caseId, description, tags } = await request.json();
        console.log(`Analyzing case: ${caseId}`);

        // 1. Generate Embedding for the input case
        // Combine description and tags for a rich semantic representation
        const queryText = `${description || ''} ${tags || ''}`;
        if (!queryText.trim()) {
            return NextResponse.json({ matches: [] });
        }

        const queryVector = await getEmbedding(queryText);

        // 2. Load Pre-computed Vectors
        // In a production app, this would be a vector database (Pinecone, Milvus, pgvector)
        let vectors: any[] = [];
        try {
            const data = await fs.readFile(VECTORS_FILE, 'utf-8');
            vectors = JSON.parse(data);
        } catch (e) {
            console.warn("Vectors file not found. Falling back to empty.");
        }

        // 3. Perform Cosine Similarity Search
        const matches = vectors.map(v => {
            const score = cosineSimilarity(queryVector as number[], v.embedding);
            return {
                id: v.id,
                title: v.metadata.title,
                summary: v.metadata.summary,
                tags: v.metadata.tags,
                score: score
            };
        })
            .sort((a, b) => b.score - a.score)
            .slice(0, 5); // Top 5 matches

        // 4. Fetch full judgment details from DB (optional, if we need more fields)
        // For now, the metadata in vectors.json is sufficient for the UI card.

        return NextResponse.json({ matches });
    } catch (e) {
        console.error("Analysis failed:", e);
        return NextResponse.json({ error: 'Failed to analyze case' }, { status: 500 });
    }
}
