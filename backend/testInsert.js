import dotenv from "dotenv";
dotenv.config();

import { v4 as uuid } from "uuid";
import getCollection from "./services/collection.js";
import { generateEmbeddings } from "./services/embeddingService.js";

async function testInsert() {
    try {
        const collection = await getCollection();

        const text = "This is a test document for ChromaDB.";

        const embedding = await generateEmbeddings(text);

        console.log("Embedding Length:", embedding.length);

        await collection.add({
            ids: [uuid()],
            documents: [text],
            embeddings: [embedding],
            metadatas: [
                {
                    source: "test"
                }
            ]
        });

        console.log("✅ Document Inserted Successfully");

        const count = await collection.count();

        console.log("Documents in Collection:", count);

    } catch (err) {
        console.error(err);
    }
}

testInsert();