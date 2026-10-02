'use client';

import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import type { AppLanderConfig, ThemePreset } from '@/types/config';
import { getConfig } from '@/lib/config';
import dynamic from 'next/dynamic';

const EditorPanel = dynamic(() => import('./EditorPanel').then(m => ({ default: m.EditorPanel })), { ssr: false });

interface EditorContextType {
  isEditing: boolean;
  setIsEditing: (v: boolean) => void;
  config: AppLanderConfig;
  updateConfig: (path: string, value: unknown) => void;
  saveConfig: () => Promise<void>;
  isDirty: boolean;
}

const EditorContext = createContext<EditorContextType | null>(null);

export function useEditor() {
  return useContext(EditorContext);
}

const isDev = process.env.NODE_ENV === 'development';

export function EditorProvider({ children }: { children: React.ReactNode }) {
  if (!isDev) return <>{children}</>;
  return <EditorProviderInner>{children}</EditorProviderInner>;
}

function EditorProviderInner({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [isEditing, setIsEditing] = useState(false);
  const [config, setConfig] = useState<AppLanderConfig>(() => getConfig());
  const [isDirty, setIsDirty] = useState(false);

  const updateConfig = useCallback((path: string, value: unknown) => {
    setConfig((prev) => {
      const next = structuredClone(prev);
      const keys = path.split('.');
      let obj: Record<string, unknown> = next as unknown as Record<string, unknown>;
      for (let i = 0; i < keys.length - 1; i++) {
        obj = obj[keys[i]] as Record<string, unknown>;
      }
      obj[keys[keys.length - 1]] = value;
      return next;
    });
    setIsDirty(true);
  }, []);

  const saveConfig = useCallback(async () => {
    try {
      const res = await fetch('/api/config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ config }),
      });
      if (res.ok) {
        setIsDirty(false);
        // Refresh server components to pick up the new config file
        router.refresh();
      }
    } catch (err) {
      console.error('Failed to save config:', err);
    }
  }, [config, router]);

  // Apply theme changes live
  useEffect(() => {
    if (!isDirty) return;
    const root = document.documentElement;
    const { theme } = config;
    const presets: Record<ThemePreset, Record<string, string>> = {
      'apple-dark': { primary: '#0A84FF', secondary: '#5E5CE6', accent: '#FF9F0A', background: '#000000', surface: '#1C1C1E', text: '#F5F5F7', textSecondary: '#86868B', border: '#38383A', gradientFrom: '#0A84FF', gradientTo: '#5E5CE6' },
      'apple-light': { primary: '#0066CC', secondary: '#5856D6', accent: '#FF9500', background: '#FFFFFF', surface: '#F5F5F7', text: '#1D1D1F', textSecondary: '#6E6E73', border: '#D2D2D7', gradientFrom: '#0066CC', gradientTo: '#5856D6' },
      minimal: { primary: '#1A1A1A', secondary: '#4A4A4A', accent: '#0066FF', background: '#FAFAFA', surface: '#FFFFFF', text: '#1A1A1A', textSecondary: '#717171', border: '#E5E5E5', gradientFrom: '#1A1A1A', gradientTo: '#4A4A4A' },
      vibrant: { primary: '#6366F1', secondary: '#EC4899', accent: '#F59E0B', background: '#0F0F23', surface: '#1A1A3E', text: '#FFFFFF', textSecondary: '#A1A1B5', border: '#2D2D5F', gradientFrom: '#6366F1', gradientTo: '#EC4899' },
      custom: { primary: '#0066CC', secondary: '#5856D6', accent: '#FF9500', background: '#FFFFFF', surface: '#F5F5F7', text: '#1D1D1F', textSecondary: '#6E6E73', border: '#D2D2D7', gradientFrom: '#0066CC', gradientTo: '#5856D6' },
    };
    const base = presets[theme.preset] ?? presets['apple-dark'];
    const colors = { ...base, ...theme.colors };

    const varMap: Record<string, string> = {
      '--color-primary': colors.primary ?? base.primary,
      '--color-secondary': colors.secondary ?? base.secondary,
      '--color-accent': colors.accent ?? base.accent,
      '--color-background': colors.background ?? base.background,
      '--color-surface': colors.surface ?? base.surface,
      '--color-text': colors.text ?? base.text,
      '--color-text-secondary': colors.textSecondary ?? base.textSecondary,
      '--color-border': colors.border ?? base.border,
      '--color-gradient-from': colors.gradientFrom ?? colors.primary ?? base.primary,
      '--color-gradient-to': colors.gradientTo ?? colors.secondary ?? base.secondary,
    };

    for (const [key, value] of Object.entries(varMap)) {
      root.style.setProperty(key, value);
    }
    document.body.style.backgroundColor = varMap['--color-background'];
    document.body.style.color = varMap['--color-text'];
  }, [config, isDirty]);

  return (
    <EditorContext.Provider value={{ isEditing, setIsEditing, config, updateConfig, saveConfig, isDirty }}>
      {children}
      <EditorPanel />
    </EditorContext.Provider>
  );
}
