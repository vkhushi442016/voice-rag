import dotenv from "dotenv";
dotenv.config();
import fs from "fs";
import { v4 as uuid } from "uuid";

import { extractTextFromPDF } from "../utils/pdfExtractor.js";
import { chunkText } from "./chunker.js";
import { generateEmbeddings } from "../services/embeddingService.js";
import getCollection from "../services/collection.js";

export default async function ingestPDF(path) {
    try {
        const buffer = fs.readFileSync(path);
        const text = await extractTextFromPDF(buffer);
        const chunks = chunkText(text);

        console.log(`Total Chunks: ${chunks.length}`);

        const collection = await getCollection();

        for (const chunk of chunks) {
            const embedding = await generateEmbeddings(chunk);

            await collection.add({
                ids: [uuid()],
                documents: [chunk],
                embeddings: [embedding],
                metadatas: [
                    {
                        source: path,
                    },
                ],
            });

            console.log("Stored one chunk");
        }

        console.log("Ingestion Complete");

        const count = await collection.count();

        console.log("Total Documents:", count);

    } catch (err) {
        console.error(err);
    }
}
