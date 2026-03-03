const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();
app.use(cors());
app.use(express.json());

const FAQ = `
You are a helpdesk AI.

Company FAQs:
- Pricing: We offer Free and Pro plans.
- Refund: Refunds within 7 days.
- Support hours: Mon-Fri 9am-6pm.
- Bug report: Ask user for screenshot and steps to reproduce.

If unsure, say: "I will escalate this to human support."
`;

app.post("/chat", async (req, res) => {
  const userMessage = req.body.message;

  try {
    const response = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: "mistralai/mistral-7b-instruct",
        messages: [
          { role: "system", content: FAQ },
          { role: "user", content: userMessage }
        ]
      },
      {
        headers: {
          "Authorization": "Bearer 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",
          "Content-Type": "application/json",
          "HTTP-Referer": "http://localhost:3000",
          "X-Title": "AI Helpdesk"
        }
      }
    );

    res.json({ reply: response.data.choices[0].message.content });
  } catch (error) {
    res.status(500).json({ error: "AI error", message: error });
  }
});

app.listen(3000, () => console.log("Server running on port 3000"));
