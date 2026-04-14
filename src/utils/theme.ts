import { Dimensions } from 'react-native';

export const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export const Colors = {
  primary: '#3D8C40',
  primaryDark: '#2E6B31',
  primaryLight: '#EAF4EA',

  savingsBg: '#E0F7F7',
  savingsText: '#007B7B',

  discountBg: '#1A6B6B',
  discountText: '#FFFFFF',

  warningBg: '#FFF8E7',
  warningBorder: '#F5A623',
  warningText: '#B07D00',
  warningIcon: '#F5A623',

  outOfStockBg: '#FFF0F0',
  outOfStockText: '#E53935',

  notServiceableText: '#E53935',

  white: '#FFFFFF',
  background: '#F2F3F5',
  surface: '#FFFFFF',
  border: '#E8E8E8',
  divider: '#F0F0F0',
  inputBorder: '#D4D4D4',

  textPrimary: '#1C1C1C',
  textSecondary: '#666666',
  textMuted: '#999999',
  textDisabled: '#BBBBBB',
  textStrikethrough: '#AAAAAA',
  textGreen: '#3D8C40',
  textTeal: '#007B7B',

  black: '#000000',
  overlay: 'rgba(0,0,0,0.45)',
  starColor: '#F5A623',
  orange: '#FF6D00',
  orangeLight: '#FFF3E0',
} as const;

export const Typography = {
  xs: 10,
  sm: 11,
  base: 12,
  md: 13,
  lg: 14,
  xl: 15,
  '2xl': 16,
  '3xl': 18,
  '4xl': 20,
  '5xl': 22,

  regular: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
  extrabold: '800' as const,
} as const;

export const Spacing = {
  xs: 4,
  sm: 6,
  md: 8,
  base: 12,
  lg: 16,
  xl: 20,
  '2xl': 24,
  '3xl': 32,
} as const;

export const Radius = {
  xs: 3,
  sm: 6,
  md: 8,
  lg: 12,
  xl: 16,
  full: 999,
} as const;

export const Shadow = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
} as const;
