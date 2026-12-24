export const colors = {
  primary: '#2563EB',
  ink: '#1E293B',
  muted: '#64748B',
  line: '#E2E8F0',
  tint: '#EFF6FF',
  dark: '#0F172A',
  danger: '#EF4444',
  warning: '#F59E0B',
  success: '#10B981',
  background: '#F8FAFC',
  white: '#FFFFFF',
} as const;

export const typography = {
  fontFamily: 'var(--font-ibm-plex-sans-arabic), "IBM Plex Sans Arabic", sans-serif',
  display: { fontSize: 56, lineHeight: '64px', fontWeight: 700 },
  h1: { fontSize: 40, lineHeight: '48px', fontWeight: 700 },
  h2: { fontSize: 32, lineHeight: '40px', fontWeight: 700 },
  h3: { fontSize: 24, lineHeight: '32px', fontWeight: 700 },
  title: { fontSize: 20, lineHeight: '28px', fontWeight: 600 },
  body: { fontSize: 16, lineHeight: '24px', fontWeight: 400 },
  small: { fontSize: 14, lineHeight: '20px', fontWeight: 400 },
  caption: { fontSize: 12, lineHeight: '16px', fontWeight: 400 },
} as const;

export const spacing = {
  4: 4,
  8: 8,
  12: 12,
  16: 16,
  20: 20,
  24: 24,
  32: 32,
  40: 40,
  48: 48,
  64: 64,
  80: 80,
} as const;

export const radius = {
  sm: 12,
  md: 16,
  lg: 20,
  xl: 24,
  xxl: 28,
  pill: 999,
} as const;

export const shadows = {
  card: '0 1px 2px rgba(15, 23, 42, 0.06)',
  popover: '0 8px 24px rgba(15, 23, 42, 0.12)',
  device: '0 24px 48px rgba(15, 23, 42, 0.16)',
} as const;

export const layout = {
  headerHeight: 80,
  container: 1280,
  gutter: {
    desktop: 24,
    tablet: 16,
    mobile: 16,
  },
  margin: {
    desktop: 80,
    tablet: 32,
    mobile: 16,
  },
} as const;
