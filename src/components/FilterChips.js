import React from 'react';
import { ScrollView, TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { FILTERS } from '../data/stocks';
import { colors, spacing, radius, fontSize, fontWeight, filterColors } from '../theme';

export default function FilterChips({ selected, onSelect }) {
  return (
    <View style={styles.wrapper}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.row}
      >
        {FILTERS.map((f) => {
          const isActive = selected === f.id;
          const fc = filterColors[f.id];
          return (
            <TouchableOpacity
              key={f.id}
              style={[
                styles.chip,
                isActive && { backgroundColor: fc.bg, borderColor: fc.active },
              ]}
              onPress={() => onSelect(f.id)}
              activeOpacity={0.7}
            >
              <Text style={styles.chipIcon}>{f.icon}</Text>
              <Text
                style={[
                  styles.chipLabel,
                  isActive && { color: fc.active, fontWeight: fontWeight.bold },
                ]}
              >
                {f.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { marginBottom: spacing.md },
  row: {
    paddingHorizontal: spacing.md,
    gap: spacing.sm,
    flexDirection: 'row',
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    backgroundColor: colors.bgCard,
    borderWidth: 1.5,
    borderColor: colors.bgBorder,
    borderRadius: radius.full,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  chipIcon: { fontSize: 14 },
  chipLabel: {
    color: colors.textSecondary,
    fontSize: fontSize.sm,
    fontWeight: fontWeight.medium,
  },
});
