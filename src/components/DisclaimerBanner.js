import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal, ScrollView } from 'react-native';
import { colors, spacing, radius, fontSize, fontWeight } from '../theme';

export default function DisclaimerBanner() {
  const [expanded, setExpanded] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <>
      <TouchableOpacity
        style={styles.banner}
        onPress={() => setExpanded(true)}
        activeOpacity={0.8}
      >
        <Text style={styles.icon}>⚠️</Text>
        <Text style={styles.bannerText}>
          <Text style={styles.bold}>Investment Disclaimer</Text> — Educational purpose only. Tap to read.
        </Text>
        <Text style={styles.arrow}>›</Text>
      </TouchableOpacity>

      <Modal visible={expanded} transparent animationType="slide">
        <View style={styles.overlay}>
          <View style={styles.modal}>
            <Text style={styles.modalTitle}>⚠️ Important Disclaimer</Text>
            <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
              <Text style={styles.modalBody}>
                <Text style={styles.bold}>StockSage is an educational app.</Text>
                {'\n\n'}
                All stock information, suggestions, and AI chatbot responses on this app are{' '}
                <Text style={styles.highlight}>strictly for educational and research purposes only</Text>
                . They do NOT constitute SEBI-registered investment advice.
                {'\n\n'}
                <Text style={styles.bold}>Investments are subject to market risk.</Text>
                {'\n'}
                Past performance of any stock or fund does NOT guarantee future returns. Stock
                prices can fall significantly, and you may lose part or all of your invested capital.
                {'\n\n'}
                <Text style={styles.bold}>Before investing:</Text>
                {'\n'}• Consult a SEBI-registered financial advisor{'\n'}
                • Read the company's annual reports and financials{'\n'}
                • Only invest money you can afford to lose entirely{'\n'}
                • Never invest borrowed money in stocks{'\n'}
                • Diversify — don't put all money in one stock{'\n\n'}
                <Text style={styles.bold}>This app does NOT:</Text>
                {'\n'}• Guarantee returns on any investment{'\n'}
                • Provide SEBI-registered advice{'\n'}
                • Take responsibility for your investment decisions{'\n\n'}
                By continuing to use this app, you acknowledge that you are making your own informed
                investment decisions at your own risk.
              </Text>
            </ScrollView>
            <TouchableOpacity
              style={styles.acceptBtn}
              onPress={() => {
                setExpanded(false);
                setDismissed(true);
              }}
            >
              <Text style={styles.acceptText}>I Understand — Continue</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.closeBtn} onPress={() => setExpanded(false)}>
              <Text style={styles.closeText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,184,0,0.08)',
    borderColor: 'rgba(255,184,0,0.25)',
    borderWidth: 1,
    borderRadius: radius.md,
    marginHorizontal: spacing.md,
    marginBottom: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  icon: { fontSize: 14, marginRight: spacing.sm },
  bannerText: {
    flex: 1,
    color: colors.gold,
    fontSize: fontSize.xs,
    lineHeight: 18,
  },
  bold: { fontWeight: fontWeight.bold },
  arrow: { color: colors.gold, fontSize: fontSize.lg, marginLeft: spacing.xs },
  // Modal
  overlay: {
    flex: 1,
    backgroundColor: colors.overlay,
    justifyContent: 'flex-end',
  },
  modal: {
    backgroundColor: colors.bgCard,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    padding: spacing.lg,
    maxHeight: '80%',
    borderTopWidth: 1,
    borderColor: colors.bgBorder,
  },
  modalTitle: {
    color: colors.gold,
    fontSize: fontSize.xl,
    fontWeight: fontWeight.bold,
    marginBottom: spacing.md,
    textAlign: 'center',
  },
  scroll: { maxHeight: 340 },
  modalBody: {
    color: colors.textSecondary,
    fontSize: fontSize.sm,
    lineHeight: 22,
  },
  highlight: {
    color: colors.textPrimary,
    fontWeight: fontWeight.semibold,
  },
  acceptBtn: {
    backgroundColor: colors.green,
    borderRadius: radius.full,
    paddingVertical: spacing.md,
    alignItems: 'center',
    marginTop: spacing.lg,
  },
  acceptText: {
    color: colors.white,
    fontSize: fontSize.md,
    fontWeight: fontWeight.bold,
  },
  closeBtn: {
    alignItems: 'center',
    paddingVertical: spacing.sm,
    marginTop: spacing.xs,
  },
  closeText: { color: colors.textSecondary, fontSize: fontSize.sm },
});
