const { PrismaClient } = require('@prisma/client');
const { pipeline } = require('@xenova/transformers');
const fs = require('fs');
const path = require('path');

const prisma = new PrismaClient();
const VECTORS_FILE = path.join(__dirname, '..', 'vectors.json');

async function generateVectors() {
    console.log('Loading AI Model...');
    const extractor = await pipeline('feature-extraction', 'Xenova/all-MiniLM-L6-v2');
    console.log('Model Loaded.');

    console.log('Fetching Judgments...');
    const judgments = await prisma.judgment.findMany();
    console.log(`Found ${judgments.length} judgments.`);

    const vectors = [];

    for (const judgment of judgments) {
        const text = `${judgment.title} ${judgment.summary} ${judgment.tags}`;
        console.log(`Embedding: ${judgment.title}`);

        const output = await extractor(text, { pooling: 'mean', normalize: true });
        const embedding = Array.from(output.data);

        vectors.push({
            id: judgment.id,
            embedding: embedding,
            metadata: {
                title: judgment.title,
                summary: judgment.summary,
                tags: judgment.tags
            }
        });
    }

    fs.writeFileSync(VECTORS_FILE, JSON.stringify(vectors, null, 2));
    console.log(`Saved ${vectors.length} vectors to ${VECTORS_FILE}`);
}

generateVectors()
    .catch(e => console.error(e))
    .finally(async () => {
        await prisma.$disconnect();
    });
