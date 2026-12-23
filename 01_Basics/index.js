import dotenv from "dotenv";
import { ChatGroq } from "@langchain/groq";

dotenv.config();

const llm = new ChatGroq({
    model: "openai/gpt-oss-120b",
    apiKey: process.env.GROQ_API_KEY, // Use the GROQ_API_KEY from the .env file
});

const aiMsg = await llm.invoke("What is generative AI?");
   
console.log(aiMsg);