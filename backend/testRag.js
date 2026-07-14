import dotenv from "dotenv";
dotenv.config();

import { askRAG } from "./services/ragService.js";

const result = await askRAG(
    "What are Khushi's technical skills?"
);

console.log("\nAnswer:\n");
console.log(result.answer);

console.log("\nRetrieved Context:\n");
console.log(result.context);