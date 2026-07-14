import dotenv from "dotenv";
dotenv.config();

import { retrieveRelevantChunks } from "./services/retrievalService.js";

const question = "What are Khushi's technical skills?";

const docs = await retrieveRelevantChunks(question);

console.log(docs);