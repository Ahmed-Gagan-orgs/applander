import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File | null;
    const dest = formData.get('dest') as string | null;

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    const targetDir = dest
      ? path.join(process.cwd(), 'public', dest)
      : path.join(process.cwd(), 'public', 'assets');

    fs.mkdirSync(targetDir, { recursive: true });
    const filePath = path.join(targetDir, file.name);
    const buffer = Buffer.from(await file.arrayBuffer());
    fs.writeFileSync(filePath, buffer);

    const publicPath = dest ? `/${dest}/${file.name}` : `/assets/${file.name}`;
    return NextResponse.json({ path: publicPath });
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}
