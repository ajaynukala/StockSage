import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Modal,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { chatWithGemini } from '../services/geminiService';
import { colors, spacing, radius, fontSize, fontWeight } from '../theme';

const WELCOME_MSG = {
  id: 'welcome',
  role: 'model',
  text: "👋 Namaste! I'm **StockSage AI**, your personal Indian stock market guide.\n\nI'm here to help you understand NSE & BSE investing — from opening your first Demat account to reading stock charts.\n\nAsk me anything! For example:\n• \"How do I start investing?\"\n• \"What is intraday trading?\"\n• \"Is TCS a good stock to buy?\"\n• \"How much money do I need to start?\"",
  time: new Date(),
};

// Simple markdown-like bold renderer
function FormattedText({ text, style }) {
  const parts = text.split(/\*\*(.*?)\*\*/g);
  return (
    <Text style={style}>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <Text key={i} style={{ fontWeight: fontWeight.bold, color: colors.textPrimary }}>
            {part}
          </Text>
        ) : (
          <Text key={i}>{part}</Text>
        )
      )}
    </Text>
  );
}

function ChatBubble({ msg }) {
  const isBot = msg.role === 'model';
  return (
    <View style={[styles.bubbleRow, isBot ? styles.bubbleRowBot : styles.bubbleRowUser]}>
      {isBot && (
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>🤖</Text>
        </View>
      )}
      <View style={[styles.bubble, isBot ? styles.bubbleBot : styles.bubbleUser]}>
        <FormattedText
          text={msg.text}
          style={[styles.bubbleText, isBot ? styles.bubbleTextBot : styles.bubbleTextUser]}
        />
        <Text style={styles.bubbleTime}>
          {new Date(msg.time).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
        </Text>
      </View>
    </View>
  );
}

const QUICK_QUESTIONS = [
  'How do I start investing?',
  'What is intraday trading?',
  'What is PE ratio?',
  'How does SIP work?',
  'What is NIFTY 50?',
];

export default function ChatModal({ visible, onClose }) {
  const [messages, setMessages] = useState([WELCOME_MSG]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (visible) {
      setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 100);
    }
  }, [visible, messages]);

  async function sendMessage(text) {
    const msg = (text || input).trim();
    if (!msg || loading) return;
    setInput('');

    const userMsg = { id: Date.now() + 'u', role: 'user', text: msg, time: new Date() };
    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);

    try {
      const history = messages.filter((m) => m.id !== 'welcome').map((m) => ({
        role: m.role,
        text: m.text,
      }));
      const reply = await chatWithGemini(history, msg);
      const botMsg = { id: Date.now() + 'b', role: 'model', text: reply, time: new Date() };
      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      const errMsg = {
        id: Date.now() + 'e',
        role: 'model',
        text: `❌ Sorry, I couldn't connect right now. Please check your internet connection or API key in \`config.js\`.\n\nError: ${err.message}`,
        time: new Date(),
      };
      setMessages((prev) => [...prev, errMsg]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <KeyboardAvoidingView
        style={styles.overlay}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={0}
      >
        <View style={styles.container}>
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.headerLeft}>
              <Text style={styles.headerTitle}>🤖 StockSage AI</Text>
              <View style={styles.statusRow}>
                <View style={styles.onlineDot} />
                <Text style={styles.statusText}>Online · NSE/BSE Expert</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
              <Text style={styles.closeBtnText}>✕</Text>
            </TouchableOpacity>
          </View>

          {/* Messages */}
          <ScrollView
            ref={scrollRef}
            style={styles.messagesArea}
            contentContainerStyle={styles.messagesContent}
            showsVerticalScrollIndicator={false}
            onContentSizeChange={() => scrollRef.current?.scrollToEnd({ animated: true })}
          >
            {messages.map((msg) => (
              <ChatBubble key={msg.id} msg={msg} />
            ))}
            {loading && (
              <View style={[styles.bubbleRow, styles.bubbleRowBot]}>
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>🤖</Text>
                </View>
                <View style={[styles.bubble, styles.bubbleBot, styles.loadingBubble]}>
                  <ActivityIndicator size="small" color={colors.green} />
                  <Text style={styles.loadingText}>Thinking...</Text>
                </View>
              </View>
            )}
          </ScrollView>

          {/* Quick Questions */}
          {messages.length <= 2 && (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.quickRow}
              contentContainerStyle={styles.quickContent}
            >
              {QUICK_QUESTIONS.map((q) => (
                <TouchableOpacity
                  key={q}
                  style={styles.quickChip}
                  onPress={() => sendMessage(q)}
                  activeOpacity={0.7}
                >
                  <Text style={styles.quickChipText}>{q}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          )}

          {/* Input */}
          <View style={styles.inputRow}>
            <TextInput
              style={styles.input}
              placeholder="Ask me about stocks, investing..."
              placeholderTextColor={colors.textMuted}
              value={input}
              onChangeText={setInput}
              multiline
              maxLength={500}
              returnKeyType="send"
              onSubmitEditing={() => sendMessage()}
              editable={!loading}
            />
            <TouchableOpacity
              style={[styles.sendBtn, (!input.trim() || loading) && styles.sendBtnDisabled]}
              onPress={() => sendMessage()}
              disabled={!input.trim() || loading}
            >
              <Text style={styles.sendIcon}>➤</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.inputHint}>
            ⚠️ For educational purposes only — not SEBI investment advice
          </Text>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: colors.overlay,
    justifyContent: 'flex-end',
  },
  container: {
    backgroundColor: colors.bg,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    height: '88%',
    borderTopWidth: 1,
    borderColor: colors.bgBorder,
  },
  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.md,
    borderBottomWidth: 1,
    borderColor: colors.bgBorder,
    backgroundColor: colors.bgCard,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
  },
  headerLeft: {},
  headerTitle: {
    color: colors.textPrimary,
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
  },
  statusRow: { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 3 },
  onlineDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.green },
  statusText: { color: colors.green, fontSize: fontSize.xs },
  closeBtn: {
    width: 36, height: 36, borderRadius: 18,
    backgroundColor: colors.bgCardAlt,
    alignItems: 'center', justifyContent: 'center',
  },
  closeBtnText: { color: colors.textSecondary, fontSize: fontSize.md, fontWeight: fontWeight.bold },
  // Messages
  messagesArea: { flex: 1 },
  messagesContent: { padding: spacing.md, paddingBottom: spacing.xl, gap: spacing.sm },
  bubbleRow: { flexDirection: 'row', alignItems: 'flex-end', gap: spacing.sm },
  bubbleRowBot: { justifyContent: 'flex-start' },
  bubbleRowUser: { justifyContent: 'flex-end' },
  avatar: {
    width: 32, height: 32, borderRadius: 16,
    backgroundColor: colors.bgCard,
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 1, borderColor: colors.green,
  },
  avatarText: { fontSize: 16 },
  bubble: {
    maxWidth: '80%',
    borderRadius: radius.lg,
    padding: spacing.md,
    paddingBottom: spacing.sm,
  },
  bubbleBot: {
    backgroundColor: colors.bgCard,
    borderColor: colors.bgBorder,
    borderWidth: 1,
    borderBottomLeftRadius: 4,
  },
  bubbleUser: {
    backgroundColor: colors.green,
    borderBottomRightRadius: 4,
  },
  bubbleText: { fontSize: fontSize.sm, lineHeight: 22 },
  bubbleTextBot: { color: colors.textPrimary },
  bubbleTextUser: { color: colors.white, fontWeight: fontWeight.medium },
  bubbleTime: { color: colors.textMuted, fontSize: fontSize.xs, marginTop: spacing.xs, textAlign: 'right' },
  loadingBubble: { flexDirection: 'row', gap: spacing.sm, alignItems: 'center' },
  loadingText: { color: colors.textSecondary, fontSize: fontSize.sm },
  // Quick Questions
  quickRow: { maxHeight: 48, marginBottom: spacing.sm },
  quickContent: { paddingHorizontal: spacing.md, gap: spacing.sm },
  quickChip: {
    backgroundColor: colors.bgCard,
    borderColor: colors.bgBorder,
    borderWidth: 1,
    borderRadius: radius.full,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  quickChipText: { color: colors.green, fontSize: fontSize.xs, fontWeight: fontWeight.semibold },
  // Input
  inputRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
  },
  input: {
    flex: 1,
    backgroundColor: colors.inputBg,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.bgBorder,
    color: colors.textPrimary,
    fontSize: fontSize.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    maxHeight: 100,
    minHeight: 48,
  },
  sendBtn: {
    width: 48, height: 48,
    backgroundColor: colors.green,
    borderRadius: radius.full,
    alignItems: 'center', justifyContent: 'center',
  },
  sendBtnDisabled: { backgroundColor: colors.bgCardAlt },
  sendIcon: { color: colors.white, fontSize: 18, fontWeight: fontWeight.bold },
  inputHint: {
    color: colors.textMuted,
    fontSize: fontSize.xs,
    textAlign: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
  },
});
