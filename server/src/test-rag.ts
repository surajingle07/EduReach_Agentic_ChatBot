import { getRAGResponse, initializeKnowledgeBase } from "./services/rag.service.ts";
import connectDB from "./config/database.config.ts";

async function main() {
  try {
    await connectDB();
    console.log("Connected to DB...");
    await initializeKnowledgeBase();
    console.log("Running getRAGResponse...");
    const ans = await getRAGResponse("What courses do you offer?");
    console.log("RAG Response:", ans);
  } catch (err) {
    console.error("Test Error:", err);
  }
  process.exit(0);
}

main();
