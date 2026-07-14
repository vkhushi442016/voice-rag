import axios from "axios";

export async function askLLM(question, context) {

    const prompt = `
You are an AI assistant.

Answer ONLY from the given context.

If the answer isn't present, say:
"I couldn't find that information."

Context:
${context}

Question:
${question}
`;

    const response = await axios.post(
        `${process.env.OLLAMA_URL}/api/generate`,
        {
            model: "llama3",
            prompt,
            stream: false
        }
    );

    return response.data.response;
}