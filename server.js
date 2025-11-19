const express = require('express');
const axios = require('axios');
const app = express();
const PORT = process.env.PORT || 10000;

app.use(express.json({ type: '*/*' }));

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const CHAT_ID = process.env.TELEGRAM_CHAT_ID;

if (!BOT_TOKEN || !CHAT_ID) {
    console.error("❌ Missing TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID");
}

app.post('/telegram', async (req, res) => {
    try {
        let message = '';

        if (typeof req.body === 'object' && req.body !== null) {
            message = JSON.stringify(req.body, null, 2);
        } else if (typeof req.body === 'string') {
            message = req.body;
        } else {
            message = 'Received alert from TradingView';
        }

        const finalMessage = `🔔 *TradingView Alert*\n\n${message}`;

        await axios.post(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
            chat_id: CHAT_ID,
            text: finalMessage,
            parse_mode: "Markdown"
        });

        console.log("✅ Alert sent to Telegram");
        res.status(200).send("OK");
    } catch (error) {
        console.error("❌ Error:", error.message);
        res.status(500).send("Error");
    }
});

app.get('/', (req, res) => {
    res.send('✅ TradingView → Telegram Webhook is running!');
});

app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});
