import express from "express";
import cors from "cors";
import { GoogleGenerativeAI } from "@google/generative-ai";

const app = express();
app.use(cors());
app.use(express.json());

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

app.post("/chat", async (req, res) => {
    try {
        const userMessage = req.body.message;

        if (!userMessage) {
            return res.json({ reply: "Please type a message." });
        }

        const model = genAI.getGenerativeModel({
            model: "gemini-1.5-flash"
        });

        const result = await model.generateContent(
            `You are a helpful customer support assistant.
Answer politely and clearly.

User: ${userMessage}`
        );

        const reply = result.response.text();
        res.json({ reply });
    } catch (error) {
        res.json({
            reply:
                "Sorry, I’m facing a technical issue. Please chat with support."
        });
    }
});

app.listen(3000, () => {
    console.log("Gemini chatbot server running on port 3000");
});
