import { Platform } from 'react-native';

export const colors = {
  bg: '#FFFFFF',
  bgSoft: '#F6F7F9',
  bgCard: '#FFFFFF',
  text: '#161B22',
  textSecondary: '#4B5563',
  textMuted: '#6B7280',
  border: '#E3E6EB',
  borderStrong: '#C9D0D9',
  accent: '#1F5FA8',
  accentHover: '#174A82',
  accentSoft: '#EDF3FA',
  accentBorder: '#C7DAF0',
  success: '#1E7B4D',
  successBg: '#E9F5EE',
  warning: '#8A5A00',
  warningBg: '#FFF4DC',
  danger: '#B42318',
  white: '#FFFFFF',
};

export const layout = {
  maxWidth: 1160,
  navHeight: 68,
};

export const fonts = {
  sans: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif',
};

export const fontSans: string | undefined = Platform.select({
  web: fonts.sans,
  default: undefined,
});
