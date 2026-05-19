# BALOCH CYBER CELL by Kamran Hasil
### 100% FREE AI — Powered by Groq (Llama 3.3 70B)

---

## Get FREE API Key (2 minutes)
1. Go to → https://console.groq.com
2. Sign up with Google or Email (FREE)
3. Click "API Keys" → "Create API Key"
4. Copy the key (starts with gsk_...)

---

## Install & Run

```bash
# 1. Install
npm install

# 2. Add key
cp .env.example .env
nano .env
# Paste: GROQ_API_KEY=gsk_your_key_here

# 3. Start
npm start
```

## Scan QR Code
WhatsApp → Settings → Linked Devices → Link a Device

---

## Fix Chrome error on EC2/Linux
```bash
sudo apt-get update && sudo apt-get install -y \
  libgbm1 libnss3 libatk1.0-0 libatk-bridge2.0-0 \
  libcups2 libdrm2 libxkbcommon0 libxcomposite1 \
  libxdamage1 libxfixes3 libxrandr2 libglib2.0-0 \
  libpango-1.0-0 libcairo2 libasound2 libx11-xcb1
```

## Run 24/7
```bash
npm install -g pm2
pm2 start index.js --name baloch-bot
pm2 save && pm2 startup
```

---
**Owner:** Kamran Hasil  
**Cost:** FREE forever (Groq free tier)
