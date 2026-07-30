import express, { Request, Response } from "express";
import { Message } from "../../../shared/types";

const router = express.Router();

router.route("/").post(async (req: Request, res: Response) => {
  try {
    let { messages, model } = req.body;
    if (!model) model = "gemma2";

    if (!messages || !Array.isArray(messages)) {
      console.log("Messages array is required.");
      return res.status(400).json({ error: "Messages array is required." });
    }

    const response = await fetch("http://localhost:11434/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: model,
        messages: messages,
        stream: false,
      }),
    });

    if (!response.ok) {
      throw new Error(`Ollama API error: ${response.statusText}`);
    }

    const data = (await response.json()) as { message: Message };

    res.json(data.message);
  } catch (error) {
    console.error("Backend Error:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

export default router;
