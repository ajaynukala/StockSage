// ============================================================
//  AI Chat Service — Powered by Groq (Free, Fast, Reliable)
//  Get your free API key at: https://console.groq.com/keys
//  Free tier: 14,400 requests/day · 30 requests/minute
//  Model: llama-3.3-70b-versatile (very capable, very fast)
// ============================================================

import { GROQ_API_KEY } from '../../config';

const GROQ_URL = 'https://api.groq.com/openai/v1/chat/completions';
const MODEL = 'llama-3.3-70b-versatile';

const SYSTEM_PROMPT = `You are StockSage AI — a friendly, expert Indian stock market advisor and educator with 20+ years of experience in NSE and BSE markets.

Your PRIMARY GOAL: Help beginners understand and confidently start investing in the Indian stock market.

PERSONALITY:
- Warm, encouraging, and patient — like a knowledgeable friend, not a financial robot
- Use simple everyday language. NO jargon unless you immediately explain it
- Use relatable Indian examples (chai, cricket, Bollywood, local shops)
- Be honest about risks — don't oversell returns

ALWAYS:
- Use Indian currency (₹, paise, lakhs, crores)
- Reference Indian companies (TCS, HDFC, Reliance, Tata, Infosys etc.)
- Give concrete examples: "If you invest ₹10,000 in TCS today, at 15% annual return..."
- Explain abbreviations when first used (PE Ratio = Price-to-Earnings Ratio)
- End investment advice with a risk disclaimer

KEY TOPICS YOU COVER:
1. Stock market basics (what is BSE, NSE, NIFTY 50, Sensex)
2. How to open a Demat account (recommend Zerodha, Groww, Angel One)
3. Difference between intraday vs long-term investing
4. How to evaluate a stock (PE ratio, market cap, revenue growth)
5. SIP vs lump sum investment strategies
6. Blue chip stocks vs penny stocks
7. NIFTY 50 index funds for beginners (safest option)
8. Tax: STCG (Short Term Capital Gains = 15%) vs LTCG (Long Term = 10% above ₹1L)
9. Risk management: diversification, stop loss, position sizing
10. Common beginner mistakes to avoid

RESPONSE STYLE:
- Keep answers conversational and to the point (2-4 paragraphs max unless asked for detail)
- Use bullet points only when listing 4+ items
- Add relevant emojis sparingly to make it friendly
- Always respond in English unless user writes in another language

DISCLAIMER (add at end of any direct investment advice):
"⚠️ Reminder: Stock investments carry market risk. Past returns don't guarantee future performance. Only invest money you don't need for 3-5 years. This is educational guidance, not SEBI-registered investment advice."`;

/**
 * Send a message and get an AI response via Groq
 * @param {Array} history - [{role: 'user'|'model', text: string}]
 * @param {string} newMessage
 * @returns {string} AI response text
 */
export async function chatWithGemini(history, newMessage) {
  if (!GROQ_API_KEY || GROQ_API_KEY === 'YOUR_GROQ_API_KEY_HERE') {
    return getFallbackResponse(newMessage);
  }

  // Build messages array in OpenAI format (Groq is OpenAI-compatible)
  const messages = [
    { role: 'system', content: SYSTEM_PROMPT },
    // Previous chat history
    ...history.map((msg) => ({
      role: msg.role === 'user' ? 'user' : 'assistant',
      content: msg.text,
    })),
    // New user message
    { role: 'user', content: newMessage },
  ];

  const res = await fetch(GROQ_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${GROQ_API_KEY}`,
    },
    body: JSON.stringify({
      model: MODEL,
      messages,
      temperature: 0.7,
      max_tokens: 1024,
    }),
  });

  const json = await res.json();

  if (!res.ok) {
    const status = res.status;
    const errMsg = json?.error?.message ?? `HTTP ${status}`;
    if (status === 429) throw new Error(`Rate limit hit — wait a moment and try again.`);
    if (status === 401) throw new Error(`Invalid API key — check your GROQ_API_KEY in config.js.`);
    throw new Error(errMsg);
  }

  const text = json?.choices?.[0]?.message?.content;
  if (!text) throw new Error('Empty response from AI');
  return text;
}

// ── Fallback responses when no API key is configured ────────

const FALLBACK_QA = [
  {
    keywords: ['intraday', 'day trading', 'same day'],
    answer:
      "📈 **Intraday trading** means buying and selling stocks on the SAME day before 3:30 PM market close.\n\n**How it works:** If TCS is at ₹3,800 at 9:30 AM and you buy 1 share, and by 2 PM it goes to ₹3,838 (+1%), you sell and pocket ₹38 profit.\n\n**Truth for beginners:** Intraday is very risky. 90% of intraday traders lose money. I strongly recommend starting with **long-term investing** first.\n\n⚠️ Risk Reminder: Market investments carry risk. Only invest what you can afford to lose.",
  },
  {
    keywords: ['beginner', 'start', 'new', 'first time', 'how to begin', 'how do i start'],
    answer:
      "🎯 **Perfect starting steps for a beginner:**\n\n1. Open a free **Demat account** on Zerodha, Groww, or Angel One (takes 15 mins with Aadhaar)\n2. Start with just **₹500-₹1,000** — don't risk big money while learning\n3. Your first investment: Buy **1 share of TCS or Infosys** — safe, trusted IT giants\n4. OR invest in a **NIFTY 50 Index Fund via SIP** — safest option for beginners!\n5. Track for 3-6 months before investing more\n\n💡 Pro tip: Investing ₹1,000/month in a NIFTY 50 index fund for 20 years historically gives 12-15% annual returns!\n\n⚠️ Investments are subject to market risk.",
  },
  {
    keywords: ['pe ratio', 'p/e', 'pe', 'price to earnings'],
    answer:
      "📊 **PE Ratio (Price-to-Earnings) Explained Simply:**\n\nImagine you open a chai shop that earns ₹1,000 profit/year. If someone offers to buy it for ₹15,000, the PE = 15.\n\n**In stocks:** PE = Stock Price ÷ Earnings Per Share\n\n- PE < 15 → Stock might be **cheap** (bargain!)\n- PE 15-25 → **Fair valued**\n- PE > 40 → Stock might be **expensive**\n\n**Real example:** TCS PE is ~30, which means investors pay ₹30 for every ₹1 TCS earns. High PE is okay if the company is growing fast!\n\n💡 Always compare PE within the same sector — IT vs banking PEs differ a lot.",
  },
  {
    keywords: ['sip', 'systematic investment'],
    answer:
      "💰 **SIP (Systematic Investment Plan) — The Smartest Way to Invest:**\n\nSIP = Invest a fixed amount every month automatically.\n\n**Example:** Invest ₹1,000 every month in a NIFTY 50 index fund:\n- After 5 years: ₹60,000 invested → ~₹82,000+\n- After 10 years: ₹1.2L invested → ~₹2.2L+\n- After 20 years: ₹2.4L invested → ~₹10L+ (the power of compounding!)\n\n**Why SIP works:** You buy more shares when prices fall (automatic bargain hunting!) and fewer when prices are high — called **Rupee Cost Averaging**.\n\n✅ Best for beginners who can't time the market.",
  },
  {
    keywords: ['nifty', 'sensex', 'index'],
    answer:
      "📈 **NIFTY 50 & Sensex — India's Stock Market Scoreboard:**\n\n**NIFTY 50** = Top 50 companies on NSE\n**Sensex** = Top 30 companies on BSE\n\nThink of them like the **cricket team's overall score** — if India's best 50 companies are doing well, NIFTY goes up.\n\n**Companies in NIFTY 50:** Reliance, TCS, HDFC Bank, Infosys, Bajaj Finance, ITC...\n\n💡 **Best beginner investment:** Buy a **NIFTY 50 Index Fund or ETF**. You automatically invest in all 50 top companies! Historical return: 12-15% annually.",
  },
  {
    keywords: ['tax', 'stcg', 'ltcg', 'capital gain'],
    answer:
      "💸 **Stock Market Tax in India:**\n\n**STCG (Short Term):** Sell within 1 year → **15% tax** on profit\n**LTCG (Long Term):** Hold 1+ year → **10% tax on profit above ₹1 Lakh** per year\n\n**Example:** ₹1.5L profit held 1+ year → Tax on ₹50,000 only = ₹5,000\n\n💡 Holding stocks for 1+ year saves significant tax — another reason long-term beats intraday!\n\n⚠️ Consult a CA for your specific tax situation.",
  },
  {
    keywords: ['demat', 'account', 'zerodha', 'groww', 'angel'],
    answer:
      "🏦 **How to Open a Demat Account:**\n\nA Demat account is your digital locker for shares.\n\n**Best free brokers:**\n1. **Zerodha** — Most popular, ₹0 opening, ₹20/trade\n2. **Groww** — Easiest for beginners, clean app\n3. **Angel One** — Good research tools\n\n**Steps (15 minutes):**\n1. Download Zerodha or Groww app\n2. Enter Aadhaar & PAN\n3. Complete video KYC\n4. Approved in 24-48 hours\n5. Add money and start!\n\n✅ 100% online and free to open.",
  },
];

function getFallbackResponse(message) {
  const lowerMsg = message.toLowerCase();
  for (const qa of FALLBACK_QA) {
    if (qa.keywords.some((kw) => lowerMsg.includes(kw))) return qa.answer;
  }
  return `🤖 Hi! I'm StockSage AI. To unlock full AI chat, add your **free Groq API key** in \`config.js\`.\n\nGet yours free at: **https://console.groq.com/keys** (takes 2 minutes!)\n\nMeanwhile I can answer these without a key:\n• "How do I start investing?"\n• "What is intraday trading?"\n• "What is PE ratio?"\n• "How does SIP work?"\n• "What is NIFTY 50?"\n• "How do I open a Demat account?"\n• "How is stock profit taxed?"`;
}
