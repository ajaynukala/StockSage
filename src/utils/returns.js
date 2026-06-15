// ============================================================
//  Investment Return Calculator
//  Helps users understand how much they can earn
// ============================================================

/**
 * Calculates compound annual growth
 * @param {number} principal - Amount invested in ₹
 * @param {number} annualReturn - Annual return % (e.g., 15 for 15%)
 * @param {number} years - Number of years
 * @returns {number} - Final value in ₹
 */
export function calculateReturn(principal, annualReturn, years) {
  return principal * Math.pow(1 + annualReturn / 100, years);
}

/**
 * Formats ₹ amount in Indian style (lakhs/crores)
 * @param {number} amount
 * @returns {string}
 */
export function formatINR(amount) {
  if (amount >= 10000000) {
    return `₹${(amount / 10000000).toFixed(2)} Cr`;
  }
  if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(2)} L`;
  }
  if (amount >= 1000) {
    return `₹${amount.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;
  }
  return `₹${Math.round(amount)}`;
}

/**
 * Generates the investment example string for a stock card
 * @param {number} annualReturnPct - e.g., 15
 * @param {string} tradingType - 'intraday' | 'longterm'
 * @param {number} basePrice - current stock price
 * @returns {object} examples object
 */
export function generateInvestmentExample(annualReturnPct, tradingType, basePrice) {
  const SAMPLE = 10000; // ₹10,000 sample investment

  if (tradingType === 'intraday') {
    // For intraday, use 1% daily move as example
    const dailyReturn = basePrice * 0.01;
    const sharesFor5k = Math.floor(5000 / basePrice);
    const profitPerShare = basePrice * 0.01;
    const totalProfit = sharesFor5k > 0 ? sharesFor5k * profitPerShare : profitPerShare;

    return {
      sampleAmount: SAMPLE,
      scenario: 'intraday',
      dailyMoveAmount: totalProfit,
      sharesFor5k,
      pricePerShare: basePrice,
      profitPerShare,
      lines: sharesFor5k > 0
        ? [
            `Buy ${sharesFor5k} shares at ₹${Math.round(basePrice)} = ₹${formatINR(sharesFor5k * basePrice)}`,
            `If it moves +1% today → price becomes ₹${Math.round(basePrice * 1.01)}`,
            `Profit: ${sharesFor5k} × ₹${Math.round(profitPerShare)} = ${formatINR(totalProfit)} in 1 day!`,
          ]
        : [
            `1 share costs ₹${Math.round(basePrice)}`,
            `If it moves +1% today → you earn ₹${Math.round(profitPerShare)}`,
            `Risk: If it falls 1%, you lose ₹${Math.round(profitPerShare)}`,
          ],
    };
  }

  // Long-term examples
  const yr1 = calculateReturn(SAMPLE, annualReturnPct, 1);
  const yr3 = calculateReturn(SAMPLE, annualReturnPct, 3);
  const yr5 = calculateReturn(SAMPLE, annualReturnPct, 5);

  const profit1 = yr1 - SAMPLE;
  const profit5 = yr5 - SAMPLE;
  const multiplier5 = (yr5 / SAMPLE).toFixed(1);

  return {
    sampleAmount: SAMPLE,
    scenario: 'longterm',
    yr1,
    yr3,
    yr5,
    profit1,
    profit5,
    multiplier5,
    lines: [
      `1 year → ${formatINR(yr1)} (profit: ${formatINR(profit1)})`,
      `3 years → ${formatINR(yr3)}`,
      `5 years → ${formatINR(yr5)} (${multiplier5}x your money!)`,
    ],
  };
}

/**
 * Returns a one-liner headline investment example for the card
 * e.g. "₹10,000 → ₹14,500 in 1 year"
 */
export function getHeadlineExample(annualReturnPct, tradingType, basePrice) {
  if (tradingType === 'intraday') {
    const dailyProfit = basePrice * 0.01;
    return `₹${Math.round(basePrice)} stock → +₹${Math.round(dailyProfit)} on a 1% move today`;
  }
  const yr1 = calculateReturn(10000, annualReturnPct, 1);
  const profit = yr1 - 10000;
  return `₹10,000 → ${formatINR(yr1)} in 1 year (+${formatINR(profit)} profit)`;
}

/**
 * Calculate how much to invest to get a target amount
 * e.g. "To earn ₹1 Lakh in 3 years at 20%..."
 */
export function reverseCalculate(targetAmount, annualReturnPct, years) {
  const factor = Math.pow(1 + annualReturnPct / 100, years);
  return targetAmount / factor;
}

/**
 * For the "If you invest ₹500" style callout on cards
 * Returns a simple, encouraging sentence for beginners
 */
export function getBeginnerCallout(annualReturnPct, tradingType) {
  if (tradingType === 'intraday') {
    return '⚡ Intraday: Returns depend on same-day stock movement. High skill + risk required.';
  }

  const yr1 = calculateReturn(500, annualReturnPct, 1);
  const yr5 = calculateReturn(500, annualReturnPct, 5);
  const profit1 = Math.round(yr1 - 500);
  const times5 = (yr5 / 500).toFixed(1);

  if (profit1 >= 100) {
    return `💡 Invest ₹500 → earn ₹${profit1} profit in just 1 year! In 5 years, ₹500 becomes ${formatINR(yr5)} (${times5}x!)`;
  }
  return `💡 Invest ₹500 → it becomes ${formatINR(yr1)} in 1 year. In 5 years: ${formatINR(yr5)}`;
}

/**
 * Format stock change with color hint
 */
export function formatChange(pct) {
  const sign = pct >= 0 ? '+' : '';
  return `${sign}${pct.toFixed(2)}%`;
}

/**
 * Returns years needed to double your money (Rule of 72)
 */
export function yearsToDouble(annualReturnPct) {
  return Math.round(72 / annualReturnPct);
}
