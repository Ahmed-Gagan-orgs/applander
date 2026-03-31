'use client';

import { useEditor } from '@/components/editor/EditorProvider';
import { getConfig } from './config';
import type { AppLanderConfig } from '@/types/config';

/**
 * Returns the live config from editor context (dev mode) or static config (production).
 * Use this in all client components that need to react to editor changes.
 */
export function useLiveConfig(): AppLanderConfig {
  const editor = useEditor();
  return editor?.config ?? getConfig();
}
