// ============================================================
//  Stock Service — Yahoo Finance API (Free, No Key Required)
//  NSE stocks use .NS suffix (e.g., RELIANCE.NS)
//  Handles CORS for web via corsproxy.io
// ============================================================

import { Platform } from 'react-native';

const YF_BASE = 'https://query1.finance.yahoo.com/v8/finance/chart/';
const YF_BASE_ALT = 'https://query2.finance.yahoo.com/v8/finance/chart/';
// CORS proxy for web (free service)
const CORS_PROXY = 'https://corsproxy.io/?url=';

const CACHE = {};
const CACHE_TTL = 60 * 1000; // 60 seconds

/**
 * Fetch live price data for a single stock ticker
 * @param {string} ticker - e.g., 'RELIANCE.NS'
 * @returns {{ price, change, changePct, high, low, volume, marketCap }}
 */
export async function fetchStockPrice(ticker) {
  // Check cache
  const cached = CACHE[ticker];
  if (cached && Date.now() - cached.ts < CACHE_TTL) {
    return cached.data;
  }

  try {
    const url = `${YF_BASE}${ticker}?range=1d&interval=5m&includePrePost=false`;
    const fetchUrl = Platform.OS === 'web' ? `${CORS_PROXY}${encodeURIComponent(url)}` : url;

    const res = await fetch(fetchUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0',
        Accept: 'application/json',
      },
    });

    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();

    const meta = json?.chart?.result?.[0]?.meta;
    if (!meta) throw new Error('No data');

    const data = {
      price: meta.regularMarketPrice ?? meta.previousClose,
      change: (meta.regularMarketPrice ?? meta.previousClose) - (meta.previousClose ?? 0),
      changePct:
        (((meta.regularMarketPrice ?? meta.previousClose) - (meta.previousClose ?? 0)) /
          (meta.previousClose ?? 1)) *
        100,
      high: meta.regularMarketDayHigh ?? meta.regularMarketPrice,
      low: meta.regularMarketDayLow ?? meta.regularMarketPrice,
      volume: meta.regularMarketVolume ?? 0,
      previousClose: meta.previousClose,
      currency: meta.currency ?? 'INR',
      exchange: meta.exchangeName ?? 'NSE',
      ticker,
      fetchedAt: Date.now(),
    };

    CACHE[ticker] = { data, ts: Date.now() };
    return data;
  } catch (err) {
    // Try alternate Yahoo Finance endpoint
    try {
      const url2 = `${YF_BASE_ALT}${ticker}?range=1d&interval=1d`;
      const fetchUrl2 = Platform.OS === 'web' ? `${CORS_PROXY}${encodeURIComponent(url2)}` : url2;
      const res2 = await fetch(fetchUrl2);
      const json2 = await res2.json();
      const meta2 = json2?.chart?.result?.[0]?.meta;
      if (!meta2) throw new Error('Alt also failed');

      const data = {
        price: meta2.regularMarketPrice ?? meta2.previousClose,
        change: (meta2.regularMarketPrice ?? meta2.previousClose) - (meta2.previousClose ?? 0),
        changePct:
          (((meta2.regularMarketPrice ?? meta2.previousClose) - (meta2.previousClose ?? 0)) /
            (meta2.previousClose ?? 1)) *
          100,
        high: meta2.regularMarketDayHigh ?? meta2.regularMarketPrice,
        low: meta2.regularMarketDayLow ?? meta2.regularMarketPrice,
        volume: meta2.regularMarketVolume ?? 0,
        previousClose: meta2.previousClose,
        currency: meta2.currency ?? 'INR',
        exchange: meta2.exchangeName ?? 'NSE',
        ticker,
        fetchedAt: Date.now(),
      };
      CACHE[ticker] = { data, ts: Date.now() };
      return data;
    } catch {
      return null; // will use basePrice from stock data
    }
  }
}

/**
 * Fetch live prices for multiple stocks in parallel (with rate limiting)
 * @param {string[]} tickers
 * @returns {Object} { [ticker]: priceData }
 */
export async function fetchMultipleStocks(tickers) {
  const BATCH_SIZE = 5; // don't hammer Yahoo
  const results = {};

  for (let i = 0; i < tickers.length; i += BATCH_SIZE) {
    const batch = tickers.slice(i, i + BATCH_SIZE);
    const batchResults = await Promise.allSettled(
      batch.map(async (ticker) => {
        const data = await fetchStockPrice(ticker);
        return { ticker, data };
      })
    );

    batchResults.forEach((r) => {
      if (r.status === 'fulfilled' && r.value.data) {
        results[r.value.ticker] = r.value.data;
      }
    });

    // Small delay between batches to avoid rate limit
    if (i + BATCH_SIZE < tickers.length) {
      await new Promise((r) => setTimeout(r, 500));
    }
  }

  return results;
}

/**
 * Format volume into readable string (e.g., 1.2M, 345K)
 */
export function formatVolume(vol) {
  if (!vol) return 'N/A';
  if (vol >= 10000000) return `${(vol / 10000000).toFixed(1)}Cr`;
  if (vol >= 100000) return `${(vol / 100000).toFixed(1)}L`;
  if (vol >= 1000) return `${(vol / 1000).toFixed(0)}K`;
  return String(vol);
}
