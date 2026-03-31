import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const ASSETS_DIR = path.join(process.cwd(), 'public', 'assets');

function walk(dir: string, prefix: string = '/assets'): string[] {
  if (!fs.existsSync(dir)) return [];
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    const publicPath = `${prefix}/${entry.name}`;
    if (entry.isDirectory()) {
      results.push(...walk(fullPath, publicPath));
    } else if (/\.(png|jpe?g|webp|svg|gif|ico)$/i.test(entry.name)) {
      results.push(publicPath);
    }
  }
  return results;
}

export async function GET() {
  const images = walk(ASSETS_DIR);
  return NextResponse.json({ images });
}
