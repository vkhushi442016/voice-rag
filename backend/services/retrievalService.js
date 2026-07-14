import { generateEmbeddings } from "./embeddingService.js";
import getCollection from "./collection.js";

export async function retrieveRelevantChunks(query, topK = 3) {
    const embedding = await generateEmbeddings(query);

    const collection = await getCollection();

    const results = await collection.query({
        queryEmbeddings: [embedding],
        nResults: 3
    });

    return results.documents[0] || [];
}