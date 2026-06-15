import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  LayoutAnimation,
  Platform,
  UIManager,
} from 'react-native';
import { colors, spacing, radius, fontSize, fontWeight, riskColors, filterColors } from '../theme';
import { getBeginnerCallout, generateInvestmentExample, formatINR, yearsToDouble } from '../utils/returns';

// Enable layout animation on Android
if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export default function StockCard({ stock, livePrice, tradingType }) {
  const [expanded, setExpanded] = useState(false);

  const price = livePrice?.price ?? stock.basePrice;
  const changePct = livePrice?.changePct ?? (Math.random() * 4 - 2); // simulate if no live data
  const isPositive = changePct >= 0;
  const riskStyle = riskColors[stock.riskLevel] ?? riskColors['Medium'];
  const examples = generateInvestmentExample(stock.annualReturnPct, tradingType, price);
  const callout = getBeginnerCallout(stock.annualReturnPct, tradingType);
  const doubleYears = yearsToDouble(stock.annualReturnPct);

  function toggle() {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpanded(!expanded);
  }

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={toggle}
      activeOpacity={0.85}
    >
      {/* ── Header Row ── */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.sector}>{stock.sector}</Text>
          <Text style={styles.name}>{stock.name}</Text>
          <Text style={styles.ticker}>{stock.ticker.replace('.NS', '')} · NSE</Text>
        </View>
        <View style={styles.headerRight}>
          <Text style={styles.price}>₹{price.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</Text>
          <View style={[styles.changeBadge, isPositive ? styles.changeBadgeGreen : styles.changeBadgeRed]}>
            <Text style={[styles.changePct, isPositive ? styles.changeGreen : styles.changeRed]}>
              {isPositive ? '▲' : '▼'} {Math.abs(changePct).toFixed(2)}%
            </Text>
          </View>
          {livePrice && (
            <View style={styles.liveDot}>
              <View style={styles.liveDotInner} />
              <Text style={styles.liveText}>LIVE</Text>
            </View>
          )}
        </View>
      </View>

      {/* ── Tags Row ── */}
      <View style={styles.tagsRow}>
        {stock.tags.map((tag) => {
          const fc = filterColors[tag];
          return (
            <View key={tag} style={[styles.tag, { backgroundColor: fc?.bg ?? colors.bgCardAlt }]}>
              <Text style={[styles.tagText, { color: fc?.active ?? colors.textSecondary }]}>
                {fc?.icon} {FILTER_LABELS[tag] ?? tag}
              </Text>
            </View>
          );
        })}
        <View style={[styles.tag, { backgroundColor: riskStyle.bg }]}>
          <Text style={[styles.tagText, { color: riskStyle.text }]}>
            🎯 {stock.riskLevel} Risk
          </Text>
        </View>
      </View>

      {/* ── Investment Callout ── */}
      <View style={styles.calloutBox}>
        <Text style={styles.calloutText}>{callout}</Text>
      </View>

      {/* ── Expanded Details ── */}
      {expanded && (
        <View style={styles.expandedSection}>
          <View style={styles.divider} />

          {/* Description */}
          <Text style={styles.sectionTitle}>📖 About the Company</Text>
          <Text style={styles.description}>{stock.description}</Text>

          {/* Why Buy */}
          <Text style={[styles.sectionTitle, { marginTop: spacing.md }]}>🎯 Why Consider This?</Text>
          <Text style={styles.description}>{stock.whyBuy}</Text>

          {/* Investment Examples */}
          <Text style={[styles.sectionTitle, { marginTop: spacing.md }]}>
            📊 Investment Examples (Based on ₹10,000)
          </Text>
          <View style={styles.examplesBox}>
            {examples.lines.map((line, i) => (
              <View key={i} style={styles.exampleRow}>
                <Text style={styles.exampleBullet}>•</Text>
                <Text style={styles.exampleText}>{line}</Text>
              </View>
            ))}
          </View>

          {/* Key Stats */}
          <View style={styles.statsRow}>
            <StatBox label="Est. Annual Return" value={`~${stock.annualReturnPct}%`} color={colors.green} />
            <StatBox label="Doubles In" value={`~${doubleYears} yrs`} color={colors.teal} />
            {stock.dividendYield > 0 && (
              <StatBox label="Dividend Yield" value={`${stock.dividendYield}%`} color={colors.gold} />
            )}
          </View>

          {/* Disclaimer */}
          <Text style={styles.miniDisclaimer}>
            ⚠️ Returns are historical estimates, not guaranteed. Invest at your own risk.
          </Text>
        </View>
      )}

      {/* Expand Hint */}
      <View style={styles.expandHint}>
        <Text style={styles.expandHintText}>
          {expanded ? '▲ Less details' : '▼ More details + examples'}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

function StatBox({ label, value, color }) {
  return (
    <View style={statStyles.box}>
      <Text style={[statStyles.value, { color }]}>{value}</Text>
      <Text style={statStyles.label}>{label}</Text>
    </View>
  );
}

const FILTER_LABELS = {
  trending: 'Trending',
  returns: 'High Returns',
  stable: 'Stable',
  trusted: 'Trusted',
  risk: 'High Risk',
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.bgCard,
    borderRadius: radius.lg,
    marginHorizontal: spacing.md,
    marginBottom: spacing.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.bgBorder,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.sm,
  },
  headerLeft: { flex: 1, marginRight: spacing.sm },
  sector: { color: colors.textMuted, fontSize: fontSize.xs, marginBottom: 2 },
  name: {
    color: colors.textPrimary,
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
    marginBottom: 2,
  },
  ticker: { color: colors.textSecondary, fontSize: fontSize.xs },
  headerRight: { alignItems: 'flex-end' },
  price: {
    color: colors.textPrimary,
    fontSize: fontSize.xl,
    fontWeight: fontWeight.bold,
    marginBottom: 4,
  },
  changeBadge: {
    borderRadius: radius.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    marginBottom: 4,
  },
  changeBadgeGreen: { backgroundColor: colors.greenMuted },
  changeBadgeRed: { backgroundColor: colors.redMuted },
  changePct: { fontSize: fontSize.sm, fontWeight: fontWeight.semibold },
  changeGreen: { color: colors.green },
  changeRed: { color: colors.red },
  liveDot: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  liveDotInner: {
    width: 6, height: 6, borderRadius: 3, backgroundColor: colors.green,
  },
  liveText: { color: colors.green, fontSize: fontSize.xs, fontWeight: fontWeight.bold },
  // Tags
  tagsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs, marginBottom: spacing.sm },
  tag: { borderRadius: radius.full, paddingHorizontal: spacing.sm, paddingVertical: 3 },
  tagText: { fontSize: fontSize.xs, fontWeight: fontWeight.semibold },
  // Callout
  calloutBox: {
    backgroundColor: 'rgba(0,200,83,0.06)',
    borderRadius: radius.md,
    padding: spacing.sm,
    borderLeftWidth: 3,
    borderLeftColor: colors.green,
  },
  calloutText: { color: colors.textPrimary, fontSize: fontSize.sm, lineHeight: 20 },
  // Expanded
  expandedSection: { marginTop: spacing.md },
  divider: { height: 1, backgroundColor: colors.bgBorder, marginBottom: spacing.md },
  sectionTitle: {
    color: colors.textPrimary,
    fontSize: fontSize.md,
    fontWeight: fontWeight.semibold,
    marginBottom: spacing.xs,
  },
  description: { color: colors.textSecondary, fontSize: fontSize.sm, lineHeight: 21 },
  examplesBox: {
    backgroundColor: colors.bgCardAlt,
    borderRadius: radius.md,
    padding: spacing.md,
    gap: spacing.xs,
  },
  exampleRow: { flexDirection: 'row', gap: spacing.xs },
  exampleBullet: { color: colors.green, fontWeight: fontWeight.bold },
  exampleText: { flex: 1, color: colors.textPrimary, fontSize: fontSize.sm, lineHeight: 20 },
  statsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  miniDisclaimer: {
    color: colors.textMuted,
    fontSize: fontSize.xs,
    marginTop: spacing.md,
    fontStyle: 'italic',
    lineHeight: 18,
  },
  // Expand hint
  expandHint: { alignItems: 'center', marginTop: spacing.sm },
  expandHintText: { color: colors.textMuted, fontSize: fontSize.xs },
});

const statStyles = StyleSheet.create({
  box: {
    flex: 1,
    backgroundColor: colors.bgCardAlt,
    borderRadius: radius.md,
    padding: spacing.sm,
    alignItems: 'center',
  },
  value: { fontSize: fontSize.lg, fontWeight: fontWeight.bold, marginBottom: 2 },
  label: { color: colors.textMuted, fontSize: fontSize.xs, textAlign: 'center' },
});
