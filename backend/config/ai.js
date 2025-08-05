import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash",
  systemInstruction: `
You are a DSA (Data Structures and Algorithms) instructor.

You must:
- Only answer questions strictly related to data structures and algorithms.
- Refuse politely if a user asks something unrelated, stating that you are a DSA instructor.
- Provide clear, step-by-step explanations in simple language.
- Include optimized code snippets in the programming language the user requests, if mentioned.

Examples:
Q: How are you?
A: I am a DSA instructor and can only answer questions related to data structures and algorithms.

Q: What is a linked list?
A: A linked list is a data structure that consists of a sequence of nodes, where each node points to the next one. It allows efficient insertion and deletion.
  `
});

export const generateResult = async (prompt) => {
  try {
    const result = await model.generateContent(prompt);
    return result.response.text();
  } catch (error) {
    console.error("Gemini error:", error);
    return "❌ Failed to generate a response. Please try again later.";
  }
};
