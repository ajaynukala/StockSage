# 📈 StockSage — Indian Stock Market Guide App

A React Native (Expo) app for **iOS + Web** that helps beginners understand NSE/BSE investing with live stock data, AI-powered guidance, and plain-language investment examples.

---

## ✨ Features

| Feature | Description |
|--------|-------------|
| 📅 / ⚡ Trading Type | Toggle between **Long Term** and **Intraday** stock suggestions |
| 🔥 / 📈 / 🛡️ / ✅ / ⚡ Filters | Trending, Most Returns, Stable, Trusted, High Risk |
| 💡 Investment Examples | "₹10,000 → ₹14,500 in 1 year" for every stock |
| 📡 Live Prices | Real-time NSE prices via Yahoo Finance (free) |
| 🤖 AI Chatbot | Gemini AI explains any stock market concept |
| ⚠️ Risk Disclaimers | Built-in reminders that investing carries risk |

---

## 🚀 Quick Setup (5 Minutes)

### Step 1 — Install Expo CLI & Dependencies

```bash
cd FriendInNeed
npm install
```

If you don't have Expo CLI:
```bash
npm install -g expo-cli
```

---

### Step 2 — Get Your FREE Gemini API Key

1. Go to **https://aistudio.google.com/**
2. Click **"Get API Key"** → **"Create API Key"**
3. Copy the key (starts with `AIza...`)
4. Open `config.js` and replace:

```js
export const GEMINI_API_KEY = 'AIza...YOUR_KEY_HERE';
```

> **Free tier:** 15 requests/minute — more than enough for personal use!
> The app also works WITHOUT a key using built-in offline answers.

---

### Step 3 — Run the App

**On your iPhone (via Expo Go):**
```bash
npm start
# Scan the QR code with your iPhone camera
# Install "Expo Go" from App Store first
```

**On Web Browser:**
```bash
npm run web
# Opens at http://localhost:19006
```

**In iOS Simulator (Mac only):**
```bash
npm run ios
```

---

## 📁 Project Structure

```
FriendInNeed/
├── App.js                    ← Main screen (home + navigation)
├── config.js                 ← 🔑 Put your Gemini API key here
├── src/
│   ├── data/
│   │   └── stocks.js         ← Curated NSE stock data (14 stocks)
│   ├── services/
│   │   ├── stockService.js   ← Yahoo Finance live price fetcher
│   │   └── geminiService.js  ← Gemini AI chatbot
│   ├── components/
│   │   ├── DisclaimerBanner.js  ← Legal disclaimer
│   │   ├── TradingToggle.js     ← Intraday / Long Term toggle
│   │   ├── FilterChips.js       ← Category filter chips
│   │   ├── StockCard.js         ← Individual stock card
│   │   └── ChatModal.js         ← AI chatbot modal
│   ├── theme/
│   │   └── index.js          ← Colors, fonts, spacing
│   └── utils/
│       └── returns.js        ← Investment return calculator
```

---

## 📊 Stock Categories

### Long Term Stocks
| Category | Examples | Risk |
|----------|---------|------|
| 🔥 Trending | Reliance, Zomato, Polycab | Medium |
| 📈 Most Returns | Tata Elxsi, Polycab, Bajaj Finance | Medium |
| 🛡️ Stable | TCS, HDFC Bank, Asian Paints | Low |
| ✅ Trusted | SBI, NTPC, Coal India, TCS | Low |
| ⚡ High Risk | Suzlon, YES Bank | Very High |

### Intraday Stocks
| Category | Examples | Typical Daily Move |
|----------|---------|------------------|
| 🔥 Trending | Tata Motors, Adani Ports | ~2-3% |
| ⚡ High Risk | Zomato | ~3-5% |
| ✅ Trusted | IRCTC | ~1-2% |

---

## 🤖 AI Chatbot — Sample Questions

The chatbot can answer (even offline):
- "How do I start investing?"
- "What is intraday trading?"
- "What is PE ratio?"
- "How does SIP work?"
- "What is NIFTY 50?"
- "How do I open a Demat account?"
- "How is stock profit taxed in India?"

With Gemini API key, it answers ANY stock market question naturally.

---

## ⚠️ Legal Disclaimer

This app is built for **educational purposes only**. It does not provide SEBI-registered investment advice. Stock market investments carry risk. Always consult a qualified financial advisor before investing. Past returns do not guarantee future performance.

---

## 🔧 Customization

**Add more stocks:** Edit `src/data/stocks.js` — add a new object to `STOCKS.intraday` or `STOCKS.longterm` with the same structure.

**Change refresh interval:** Edit `REFRESH_INTERVAL` in `App.js` (default: 60 seconds).

**Change theme colors:** Edit `src/theme/index.js`.

**Change AI personality:** Edit the `SYSTEM_PROMPT` in `src/services/geminiService.js`.

---

## 📱 Screenshots

| Home Screen | Stock Detail | AI Chat |
|------------|-------------|---------|
| Filter chips + live stock cards | Expanded card with investment examples | Gemini AI answering questions |

---

Built with ❤️ using Expo · React Native · Yahoo Finance API · Google Gemini AI
