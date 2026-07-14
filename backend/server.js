import express from "express"
import cors from "cors";
import dotenv from "dotenv";
import getCollection from "./services/collection.js";
import chatRoutes from "./routes/chatRoutes.js";
import uploadRoutes from "./routes/uploadRoute.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Voice RAG Backend Running");
})

async function connectToChromaDB() {
    try {
        await getCollection();
        console.log("Connected to ChromaDB");
    } catch (error) {
        console.error(error);
    }
}

connectToChromaDB();

app.use("/api/chat", chatRoutes);
app.use("/api/upload", uploadRoutes);

const PORT = process.env.PORT || 5010;

app.listen(PORT, () => {
    console.log(`Server is running on ${PORT}`);
})