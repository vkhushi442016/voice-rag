import axios from "axios";
export async function generateEmbeddings(text) {
    console.log("OLLAMA_URL:", process.env.OLLAMA_URL);

    const response = await axios.post(
        `${process.env.OLLAMA_URL}/api/embed`,
        {
            model: "nomic-embed-text",
            input: text,
        }
    );

    return response.data.embeddings[0];
}