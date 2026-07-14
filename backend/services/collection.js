import client from "./chromaDB.js";

let collection;

export default async function getCollection() {
    if(!collection){
        collection = await client.getOrCreateCollection({
            name: "voice-rag"
        })

        console.log("Collection Ready");
    }

    return collection;
}