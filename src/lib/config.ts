import { config as userConfig } from '../../config';
import { resolveTheme, themeToCSSVariables, type ResolvedTheme } from './theme';
import type { AppLanderConfig } from '../types/config';

let _resolvedTheme: ResolvedTheme | null = null;

export function getConfig(): AppLanderConfig {
  return userConfig;
}

export function getResolvedTheme(): ResolvedTheme {
  if (!_resolvedTheme) {
    _resolvedTheme = resolveTheme(userConfig.theme);
  }
  return _resolvedTheme;
}

export function getCSSVariables(): Record<string, string> {
  return themeToCSSVariables(getResolvedTheme());
}
