import dotenv from "dotenv";
dotenv.config();

import getCollection from "./services/collection.js";

const collection = await getCollection();

const count = await collection.count();

console.log("Documents:", count);