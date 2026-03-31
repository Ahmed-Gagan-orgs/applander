import type { ThemeColors, ThemeConfig, ThemePreset, BorderRadiusScale } from '../types/config';

const appleDark: ThemeColors = {
  primary: '#0A84FF',
  secondary: '#5E5CE6',
  accent: '#FF9F0A',
  background: '#000000',
  surface: '#1C1C1E',
  text: '#F5F5F7',
  textSecondary: '#86868B',
  border: '#38383A',
  gradientFrom: '#0A84FF',
  gradientTo: '#5E5CE6',
};

const appleLight: ThemeColors = {
  primary: '#0066CC',
  secondary: '#5856D6',
  accent: '#FF9500',
  background: '#FFFFFF',
  surface: '#F5F5F7',
  text: '#1D1D1F',
  textSecondary: '#6E6E73',
  border: '#D2D2D7',
  gradientFrom: '#0066CC',
  gradientTo: '#5856D6',
};

const minimal: ThemeColors = {
  primary: '#1A1A1A',
  secondary: '#4A4A4A',
  accent: '#0066FF',
  background: '#FAFAFA',
  surface: '#FFFFFF',
  text: '#1A1A1A',
  textSecondary: '#717171',
  border: '#E5E5E5',
  gradientFrom: '#1A1A1A',
  gradientTo: '#4A4A4A',
};

const vibrant: ThemeColors = {
  primary: '#6366F1',
  secondary: '#EC4899',
  accent: '#F59E0B',
  background: '#0F0F23',
  surface: '#1A1A3E',
  text: '#FFFFFF',
  textSecondary: '#A1A1B5',
  border: '#2D2D5F',
  gradientFrom: '#6366F1',
  gradientTo: '#EC4899',
};

const presets: Record<ThemePreset, ThemeColors> = {
  'apple-dark': appleDark,
  'apple-light': appleLight,
  minimal,
  vibrant,
  custom: appleLight,
};

const radiusMap: Record<BorderRadiusScale, string> = {
  none: '0px',
  sm: '6px',
  md: '12px',
  lg: '20px',
  full: '9999px',
};

export interface ResolvedTheme {
  colors: ThemeColors;
  fontHeading: string;
  fontBody: string;
  borderRadius: string;
  darkMode: boolean;
}

export function resolveTheme(theme: ThemeConfig): ResolvedTheme {
  const preset = presets[theme.preset] ?? presets['apple-dark'];
  const colors: ThemeColors = { ...preset, ...theme.colors };

  return {
    colors,
    fontHeading: theme.font?.heading ?? 'Inter',
    fontBody: theme.font?.body ?? 'Inter',
    borderRadius: radiusMap[theme.borderRadius ?? 'lg'],
    darkMode: theme.darkMode ?? (theme.preset === 'apple-dark' || theme.preset === 'vibrant'),
  };
}

export function themeToCSSVariables(resolved: ResolvedTheme): Record<string, string> {
  const { colors } = resolved;
  return {
    '--color-primary': colors.primary,
    '--color-secondary': colors.secondary,
    '--color-accent': colors.accent,
    '--color-background': colors.background,
    '--color-surface': colors.surface,
    '--color-text': colors.text,
    '--color-text-secondary': colors.textSecondary,
    '--color-border': colors.border,
    '--color-gradient-from': colors.gradientFrom ?? colors.primary,
    '--color-gradient-to': colors.gradientTo ?? colors.secondary,
    '--radius': resolved.borderRadius,
  };
}
