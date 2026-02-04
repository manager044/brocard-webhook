
import express from "express";
import fetch from "node-fetch";

const app = express();
app.use(express.json());

// ТВОЙ БОТ
const BOT_TOKEN = "7694106873:AAH3NLkH1VmLCqguIsgzMduV744to43UF_8";

// ТВОЙ НОВЫЙ КАНАЛ
const CHANNEL_ID = "-1003876007751";

app.get("/", (req, res) => {
  res.send("BroCard webhook server is running");
});

// Webhook для BroCard (payments)
app.post("/for-webhooks-of-payments", async (req, res) => {
  try {
    const d = req.body;

    const text =
`💳 BroCard payment

ID: ${d?.id ?? "-"}
Amount: ${d?.amount ?? "-"} ${d?.currency ?? ""}
Initial: ${d?.initial_amount ?? "-"} ${d?.initial_currency ?? ""}
Merchant: ${d?.merchant?.name ?? "-"}
Country: ${d?.merchant?.country?.code ?? "-"}
Status: ${d?.status ?? "-"}
`;

    await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: CHANNEL_ID,
        text: text
      })
    });

    res.send("ok");
  } catch (err) {
    console.error(err);
    res.status(500).send("error");
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server started on port", PORT);
});
