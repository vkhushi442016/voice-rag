import { retrieveRelevantChunks } from "./retrievalService.js";
import { askLLM } from "./llmService.js";

export async function askRAG(question) {

    const chunks = await retrieveRelevantChunks(question);

    const context = chunks.join("\n\n");

    const answer = await askLLM(question, context);

    return {
        answer,
        context: chunks
    };
}