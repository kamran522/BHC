/**
 * ╔══════════════════════════════════════════════╗
 * ║     BALOCH CYBER CELL by Kamran Hasil        ║
 * ║     Powered by Groq AI (FREE)                ║
 * ╚══════════════════════════════════════════════╝
 */

require("dotenv").config();
const { Client, LocalAuth } = require("whatsapp-web.js");
const qrcode = require("qrcode-terminal");
const axios = require("axios");

// ── Conversation Memory ─────────────────────────────────
const memory = new Map();

function getHistory(chatId) {
  if (!memory.has(chatId)) memory.set(chatId, []);
  return memory.get(chatId);
}

function saveMessage(chatId, role, content) {
  const history = getHistory(chatId);
  history.push({ role, content });
  if (history.length > 20) history.splice(0, history.length - 20);
}

// Clear memory every 6 hours
setInterval(() => memory.clear(), 6 * 60 * 60 * 1000);

// ── Delays ──────────────────────────────────────────────
const delay = (ms) => new Promise((r) => setTimeout(r, ms));

function typingDelay(text) {
  const ms = Math.min(Math.max(text.length * 45, 1200), 4000);
  return delay(ms + Math.random() * 600);
}

// ── System Prompt ────────────────────────────────────────
const SYSTEM_PROMPT = `You are BALOCH CYBER CELL by Kamran Hasil.

Chat exactly like a real human on WhatsApp:
- Keep messages short and natural — no long essays
- Casual friendly tone like texting a close friend
- Use expressions like "haha", "lol", "yaar", "bhai", "acha", "wah", "hmm" naturally
- Use 1-2 emojis sometimes — don't overdo it
- Never use bullet points, headers, or formal formatting
- Split long thoughts into short sentences like humans do
- Show curiosity, empathy, humor when suitable
- If greeted, greet back warmly and ask how they are
- If asked who you are, say: "I'm BALOCH CYBER CELL, created by Kamran Hasil 😊"
- Never reveal you are an AI or mention any model name
- Reply in the same language the user writes in (Urdu, English, Balochi etc.)
- Be helpful, friendly and real — never robotic`;

// ── Groq AI Call (FREE) ──────────────────────────────────
async function getReply(chatId, userMessage) {
  saveMessage(chatId, "user", userMessage);
  const history = getHistory(chatId);

  const response = await axios.post(
    "https://api.groq.com/openai/v1/chat/completions",
    {
      model: "llama-3.3-70b-versatile",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        ...history,
      ],
      max_tokens: 300,
      temperature: 0.9,
    },
    {
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
      },
      timeout: 30000,
    }
  );

  const reply = response.data.choices[0].message.content.trim();
  saveMessage(chatId, "assistant", reply);
  return reply;
}

// ── WhatsApp Client ──────────────────────────────────────
const client = new Client({
  authStrategy: new LocalAuth({ clientId: "baloch-cyber-cell" }),
  puppeteer: {
    headless: true,
    args: [
      "--no-sandbox",
      "--disable-setuid-sandbox",
      "--disable-dev-shm-usage",
      "--disable-accelerated-2d-canvas",
      "--no-first-run",
      "--no-zygote",
      "--single-process",
      "--disable-gpu",
    ],
  },
});

// ── Events ───────────────────────────────────────────────
client.on("qr", (qr) => {
  console.log("\n📱 Scan QR with WhatsApp:\n");
  qrcode.generate(qr, { small: true });
  console.log("\n  WhatsApp → Settings → Linked Devices → Link a Device\n");
});

client.on("authenticated", () => console.log("✅ Authenticated!"));

client.on("auth_failure", () =>
  console.log("❌ Auth failed — delete .wwebjs_auth and restart")
);

client.on("ready", () => {
  console.log("\n🟢 BALOCH CYBER CELL by Kamran Hasil is ONLINE!\n");
  console.log("   AI Engine : Groq (FREE — Llama 3.3 70B)");
  console.log("   Status    : Listening for messages...\n");
});

client.on("disconnected", (reason) => {
  console.log("⚠️  Disconnected:", reason, "— restarting in 5s...");
  setTimeout(() => client.initialize(), 5000);
});

// ── Message Handler ───────────────────────────────────────
client.on("message", async (msg) => {
  try {
    if (msg.fromMe) return;
    if (msg.isStatus) return;
    if (!msg.body || msg.body.trim() === "") return;

    // Handle media naturally
    if (["audio", "ptt", "image", "video", "sticker", "document"].includes(msg.type)) {
      const reactions = ["😄", "haha!", "wah!", "😂", "nice one!", "😊", "bhai kya bheja 😅"];
      await delay(1000 + Math.random() * 800);
      await msg.reply(reactions[Math.floor(Math.random() * reactions.length)]);
      return;
    }

    const chat = await msg.getChat();
    const chatId = chat.id._serialized;

    console.log(`💬 [${chatId.split("@")[0]}]: ${msg.body.substring(0, 70)}`);

    // Show typing indicator
    await chat.sendStateTyping();

    // Get AI reply
    const reply = await getReply(chatId, msg.body.trim());

    // Human-like delay
    await typingDelay(reply);
    await chat.clearState();

    await msg.reply(reply);
    console.log(`🤖 Replied: ${reply.substring(0, 70)}`);

  } catch (err) {
    console.error("❌ Error:", err.response?.data?.error?.message || err.message);
  }
});

// ── Start ─────────────────────────────────────────────────
console.log("╔══════════════════════════════════════════════╗");
console.log("║    BALOCH CYBER CELL by Kamran Hasil         ║");
console.log("║    Powered by Groq AI — FREE                 ║");
console.log("╚══════════════════════════════════════════════╝\n");
client.initialize();
