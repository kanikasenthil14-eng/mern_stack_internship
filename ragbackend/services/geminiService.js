
import { GoogleGenAI } from "@google/genai";

// Create Gemini client when needed
const getAI = () => {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
        throw new Error("GEMINI_API_KEY is missing in .env");
    }

    return new GoogleGenAI({
        apiKey
    });
};


// Convert text into embeddings
export const createEmbedding = async (text, taskType) => {

    const ai = getAI();

    const response = await ai.models.embedContent({
        model: "gemini-embedding-001",
        contents: text,

        config: {
            taskType: taskType
        }
    });

    return response.embeddings[0].values;
};


// Generate answer using Gemini
export const generateAnswer = async (question, context) => {

    const ai = getAI();

    const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",

        contents: `
            Answer using only the following document information.

            Document:
            ${context}

            Question:
            ${question}

            If the answer is not available,
            say "Answer not found in the uploaded document."
        `
    });

    return response.text;
};






// import { GoogleGenAI } from "@google/genai";

// const ai=new GoogleGenAI({
//     apiKey: process.env.GEMINI_API_KEY
// });

// //Convert text into embeddings
// export const createEmbedding=async(text, taskType)=>{
//     const response=await ai.models.embedContent({
//         model:"gemini-embedding-001",//used to convert to numerical representation
//         content:text,
            
//         config:{
//             taskType:taskType
//         }
//     });
//     return response.embedding[0].values;
// };

// //Generate answer using Gemini
// export const generateAnswer=async(question, context)=>{
//     const response = await ai.getGenerativeModel({
//         model:"gemini-3.5-flash-lite",
//         contents: `
//             Answer using only the following document information.
//             Document:
//             ${context}
//             Question:
//             ${question}
//             If the answer is not available,
//             say "Answer not found in the uploaded document."`
//     });

//     return response.text;
// };