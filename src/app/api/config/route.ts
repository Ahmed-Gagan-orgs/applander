import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const CONFIG_PATH = path.join(process.cwd(), 'config.ts');

export async function POST(request: Request) {
  try {
    const { config } = await request.json();
    if (!config || typeof config !== 'object') {
      return NextResponse.json({ error: 'Invalid config' }, { status: 400 });
    }

    const configStr = serializeConfig(config, 1);
    const fileContent = `import type { AppLanderConfig } from './src/types/config';

export const config: AppLanderConfig = ${configStr};
`;

    fs.writeFileSync(CONFIG_PATH, fileContent, 'utf-8');
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}

function serializeConfig(obj: unknown, depth: number): string {
  const indent = '  '.repeat(depth);
  const outerIndent = '  '.repeat(depth - 1);

  if (obj === null || obj === undefined) return 'undefined';
  if (typeof obj === 'string') return JSON.stringify(obj);
  if (typeof obj === 'number' || typeof obj === 'boolean') return String(obj);

  if (Array.isArray(obj)) {
    if (obj.length === 0) return '[]';
    const items = obj.map((item) => `${indent}${serializeConfig(item, depth + 1)}`);
    return `[\n${items.join(',\n')}\n${outerIndent}]`;
  }

  if (typeof obj === 'object') {
    const entries = Object.entries(obj as Record<string, unknown>).filter(
      ([, v]) => v !== undefined
    );
    if (entries.length === 0) return '{}';
    const lines = entries.map(
      ([key, value]) => `${indent}${key}: ${serializeConfig(value, depth + 1)}`
    );
    return `{\n${lines.join(',\n')},\n${outerIndent}}`;
  }

  return String(obj);
}
