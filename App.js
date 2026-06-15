import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Platform,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';

import { STOCKS, FILTERS } from './src/data/stocks';
import { fetchMultipleStocks } from './src/services/stockService';
import { colors, spacing, radius, fontSize, fontWeight } from './src/theme';

import DisclaimerBanner from './src/components/DisclaimerBanner';
import TradingToggle from './src/components/TradingToggle';
import FilterChips from './src/components/FilterChips';
import StockCard from './src/components/StockCard';
import ChatModal from './src/components/ChatModal';

const REFRESH_INTERVAL = 60 * 1000; // refresh live prices every 60s

export default function App() {
  const [tradingType, setTradingType] = useState('longterm');
  const [activeFilter, setActiveFilter] = useState('trending');
  const [livePrices, setLivePrices] = useState({});
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(null);
  const intervalRef = useRef(null);

  // Get stocks for current trading type
  const allStocks = tradingType === 'intraday' ? STOCKS.intraday : STOCKS.longterm;

  // Filter stocks by active filter tag
  const filteredStocks = activeFilter
    ? allStocks.filter((s) => s.tags.includes(activeFilter))
    : allStocks;

  // If filter gives zero results, show all
  const displayStocks = filteredStocks.length > 0 ? filteredStocks : allStocks;

  // Fetch live prices
  const loadPrices = useCallback(async (silent = false) => {
    if (!silent) setLoading(true);
    try {
      const tickers = allStocks.map((s) => s.ticker);
      const prices = await fetchMultipleStocks(tickers);
      setLivePrices((prev) => ({ ...prev, ...prices }));
      setLastUpdated(new Date());
    } catch (e) {
      // silently fail — cards use basePrice as fallback
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [tradingType]);

  useEffect(() => {
    loadPrices();
    // Auto-refresh every 60 seconds
    intervalRef.current = setInterval(() => loadPrices(true), REFRESH_INTERVAL);
    return () => clearInterval(intervalRef.current);
  }, [loadPrices]);

  function onRefresh() {
    setRefreshing(true);
    loadPrices();
  }

  // Adjust filter when switching trading type
  function handleTradingTypeChange(type) {
    setTradingType(type);
    setActiveFilter('trending');
  }

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor={colors.bg} />

      {/* ── App Header ── */}
      <View style={styles.header}>
        <View>
          <Text style={styles.appName}>📈 StockSage</Text>
          <Text style={styles.appTagline}>Indian Market · NSE / BSE</Text>
        </View>
        <View style={styles.headerRight}>
          {lastUpdated && (
            <Text style={styles.updatedText}>
              ⏱ {lastUpdated.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
            </Text>
          )}
          <View style={styles.marketStatus}>
            <View style={styles.marketDot} />
            <Text style={styles.marketText}>NSE LIVE</Text>
          </View>
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colors.green}
            colors={[colors.green]}
          />
        }
      >
        {/* Disclaimer */}
        <DisclaimerBanner />

        {/* Trading Type Toggle */}
        <TradingToggle selected={tradingType} onSelect={handleTradingTypeChange} />

        {/* Filter Chips */}
        <FilterChips selected={activeFilter} onSelect={setActiveFilter} />

        {/* Section Header */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            {FILTERS.find((f) => f.id === activeFilter)?.icon}{' '}
            {FILTERS.find((f) => f.id === activeFilter)?.label ?? 'All'} Stocks
          </Text>
          <Text style={styles.sectionCount}>{displayStocks.length} stocks</Text>
        </View>

        {/* Filter Description */}
        <Text style={styles.filterDesc}>
          {FILTERS.find((f) => f.id === activeFilter)?.description}
        </Text>

        {/* Stock Cards */}
        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={colors.green} />
            <Text style={styles.loadingText}>Fetching live prices from NSE...</Text>
          </View>
        ) : (
          displayStocks.map((stock) => (
            <StockCard
              key={stock.id}
              stock={stock}
              livePrice={livePrices[stock.ticker]}
              tradingType={tradingType}
            />
          ))
        )}

        {/* Bottom spacer so FAB doesn't cover last card */}
        <View style={{ height: 100 }} />
      </ScrollView>

      {/* ── Floating Chat Button ── */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => setChatOpen(true)}
        activeOpacity={0.85}
      >
        <Text style={styles.fabIcon}>💬</Text>
        <Text style={styles.fabLabel}>Ask AI</Text>
      </TouchableOpacity>

      {/* ── Chat Modal ── */}
      <ChatModal visible={chatOpen} onClose={() => setChatOpen(false)} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingTop: Platform.OS === 'android' ? spacing.md : spacing.sm,
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
    borderColor: colors.bgBorder,
  },
  appName: {
    color: colors.textPrimary,
    fontSize: fontSize.xxl,
    fontWeight: fontWeight.heavy,
    letterSpacing: -0.5,
  },
  appTagline: {
    color: colors.textSecondary,
    fontSize: fontSize.xs,
    marginTop: 1,
  },
  headerRight: { alignItems: 'flex-end', gap: 4 },
  updatedText: { color: colors.textMuted, fontSize: fontSize.xs },
  marketStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.greenMuted,
    borderRadius: radius.full,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    gap: 5,
  },
  marketDot: {
    width: 7, height: 7, borderRadius: 3.5, backgroundColor: colors.green,
  },
  marketText: { color: colors.green, fontSize: fontSize.xs, fontWeight: fontWeight.bold },
  // Scroll
  scroll: { flex: 1 },
  scrollContent: { paddingTop: spacing.md },
  // Section
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    marginBottom: spacing.xs,
  },
  sectionTitle: {
    color: colors.textPrimary,
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
  },
  sectionCount: {
    color: colors.textMuted,
    fontSize: fontSize.sm,
    backgroundColor: colors.bgCard,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radius.full,
  },
  filterDesc: {
    color: colors.textSecondary,
    fontSize: fontSize.xs,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.md,
    lineHeight: 18,
  },
  // Loading
  loadingContainer: {
    alignItems: 'center',
    paddingVertical: spacing.xxl,
    gap: spacing.md,
  },
  loadingText: { color: colors.textSecondary, fontSize: fontSize.md },
  // FAB
  fab: {
    position: 'absolute',
    bottom: Platform.OS === 'ios' ? 36 : 24,
    right: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.green,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: radius.full,
    shadowColor: colors.green,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  fabIcon: { fontSize: 20 },
  fabLabel: {
    color: colors.white,
    fontSize: fontSize.md,
    fontWeight: fontWeight.bold,
  },
});
