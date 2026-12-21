import "dotenv/config";
import { ChatGroq } from "@langchain/groq";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai"


const groq = new ChatGroq({
    apiKey: process.env.GROQ_API_KEY,
    model: "llama-3.3-70b-versatile",
});




const gemini = new ChatGoogleGenerativeAI({
    apiKey: process.env.GOOGLE_API_KEY,
    model: "gemini-2.5-pro",
    temperature: 0,
    maxRetries: 2,
    // other params...
})

export const getModel = (agent) => {
    switch (agent) {
        case "chat":
            return groq;
        case "search":
            return groq
        case "coding":
            return gemini
        // case "pdf":
        //     return groq
        // case "ppt":
        //     return groq
        // case "search":
        //     return groq

        default:
            return groq;
    }
}
