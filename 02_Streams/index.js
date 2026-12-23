import dotenv from "dotenv";
import { ChatGroq } from "@langchain/groq";
import rl from "readline/promises";

dotenv.config();

const readline = rl.createInterface({
    input: process.stdin,
    output: process.stdout
});

const llm = new ChatGroq({
    model: "openai/gpt-oss-120b",
    apiKey: process.env.GROQ_API_KEY, // Use the GROQ_API_KEY from the .env file
});

while(true) {
    const userInput = await readline.question("Enter your message: ");

    const res = await llm.stream([{
        role: "user",
        content: userInput
    }]);

    for await (const chunk of res) {
        console.log(chunk.content);
        process.stdout.write(chunk.content);
    }

    process.stdout.write("\n");
}


