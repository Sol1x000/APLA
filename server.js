// Предположим, что у тебя уже есть:
// import express from "express";
// import OpenAI from "openai";
// import cors from "cors";
// import dotenv from "dotenv";
// const app = express();

app.use(cors());
app.use(express.json());

// OpenAI API
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// Новый маршрут для AI
app.post("/ask", async (req, res) => {
  const { question, mode } = req.body;

  try {
    const prompt = mode === "simple"
      ? `Explain this simply: ${question}`
      : question;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
    });

    res.json({ answer: completion.choices[0].message.content });

  } catch (error) {
    console.error(error);
    res.status(500).json({ answer: "Error ❌" });
  }
});
