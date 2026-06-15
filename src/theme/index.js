export const colors = {
  // Backgrounds
  bg: '#0B0E11',
  bgCard: '#141B2D',
  bgCardAlt: '#1A2236',
  bgBorder: '#1E2A45',

  // Brand / Accent
  green: '#00C853',
  greenDark: '#00A843',
  greenMuted: 'rgba(0,200,83,0.12)',
  red: '#FF1744',
  redMuted: 'rgba(255,23,68,0.12)',
  gold: '#FFB800',
  goldMuted: 'rgba(255,184,0,0.12)',
  purple: '#7C6FFF',
  purpleMuted: 'rgba(124,111,255,0.12)',
  teal: '#00BCD4',
  tealMuted: 'rgba(0,188,212,0.12)',

  // Text
  textPrimary: '#FFFFFF',
  textSecondary: '#8A9BB5',
  textMuted: '#4A5568',

  // Misc
  white: '#FFFFFF',
  black: '#000000',
  overlay: 'rgba(0,0,0,0.75)',
  inputBg: '#1A2236',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  full: 999,
};

export const fontSize = {
  xs: 11,
  sm: 13,
  md: 15,
  lg: 17,
  xl: 20,
  xxl: 24,
  title: 30,
};

export const fontWeight = {
  regular: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
  heavy: '800',
};

// Risk badge colors
export const riskColors = {
  Low: { bg: 'rgba(0,200,83,0.15)', text: '#00C853' },
  'Low-Medium': { bg: 'rgba(0,200,83,0.15)', text: '#00C853' },
  Medium: { bg: 'rgba(255,184,0,0.15)', text: '#FFB800' },
  'Medium-High': { bg: 'rgba(255,107,0,0.15)', text: '#FF6B00' },
  High: { bg: 'rgba(255,23,68,0.15)', text: '#FF1744' },
  'Very High': { bg: 'rgba(255,23,68,0.2)', text: '#FF1744' },
};

// Filter tag colors
export const filterColors = {
  trending: { active: '#FF6B00', bg: 'rgba(255,107,0,0.15)', icon: '🔥' },
  returns: { active: '#00C853', bg: 'rgba(0,200,83,0.15)', icon: '📈' },
  stable: { active: '#00BCD4', bg: 'rgba(0,188,212,0.15)', icon: '🛡️' },
  trusted: { active: '#7C6FFF', bg: 'rgba(124,111,255,0.15)', icon: '✅' },
  risk: { active: '#FF1744', bg: 'rgba(255,23,68,0.15)', icon: '⚡' },
};
