import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors, spacing, radius, fontSize, fontWeight } from '../theme';

const OPTIONS = [
  { id: 'longterm', label: 'Long Term', icon: '📅', subtitle: 'Hold months to years' },
  { id: 'intraday', label: 'Intraday', icon: '⚡', subtitle: 'Buy & sell same day' },
];

export default function TradingToggle({ selected, onSelect }) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Trading Type</Text>
      <View style={styles.toggleRow}>
        {OPTIONS.map((opt) => {
          const isActive = selected === opt.id;
          return (
            <TouchableOpacity
              key={opt.id}
              style={[styles.pill, isActive && styles.pillActive]}
              onPress={() => onSelect(opt.id)}
              activeOpacity={0.75}
            >
              <Text style={styles.pillIcon}>{opt.icon}</Text>
              <View>
                <Text style={[styles.pillLabel, isActive && styles.pillLabelActive]}>
                  {opt.label}
                </Text>
                <Text style={[styles.pillSub, isActive && styles.pillSubActive]}>
                  {opt.subtitle}
                </Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.md,
    marginBottom: spacing.md,
  },
  label: {
    color: colors.textSecondary,
    fontSize: fontSize.xs,
    fontWeight: fontWeight.semibold,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: spacing.sm,
  },
  toggleRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  pill: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.bgCard,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    borderWidth: 1.5,
    borderColor: colors.bgBorder,
  },
  pillActive: {
    backgroundColor: colors.greenMuted,
    borderColor: colors.green,
  },
  pillIcon: { fontSize: 22 },
  pillLabel: {
    color: colors.textSecondary,
    fontSize: fontSize.md,
    fontWeight: fontWeight.semibold,
  },
  pillLabelActive: { color: colors.green },
  pillSub: {
    color: colors.textMuted,
    fontSize: fontSize.xs,
    marginTop: 1,
  },
  pillSubActive: { color: colors.green, opacity: 0.7 },
});
