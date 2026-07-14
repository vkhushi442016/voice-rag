import { askRAG } from "../services/ragService.js";

export async function chat(req, res) {
    try {
        const { question } = req.body;

        if (!question) {
            return res.status(400).json({
                success: false,
                message: "Question is required"
            });
        }

        const result = await askRAG(question);

        res.json({
            success: true,
            answer: result.answer,
            context: result.context
        });

    } catch (err) {
        console.error(err);

        res.status(500).json({
            success: false,
            message: err.message
        });
    }
}