import { NextResponse } from 'next/server';
import fs from 'fs';

export async function GET() {
  try {
    const urlFile = '/tmp/current-tunnel-url.txt';
    let tunnelUrl = '';

    if (fs.existsSync(urlFile)) {
      tunnelUrl = fs.readFileSync(urlFile, 'utf-8').trim();
    }

    // Also check the tunnel log as backup
    const logFile = '/tmp/cloudflare-tunnel.log';
    if (!tunnelUrl && fs.existsSync(logFile)) {
      const logContent = fs.readFileSync(logFile, 'utf-8');
      const match = logContent.match(/https:\/\/[a-z0-9-]+\.trycloudflare\.com/);
      if (match) {
        tunnelUrl = match[0];
      }
    }

    return NextResponse.json({
      url: tunnelUrl,
      timestamp: new Date().toISOString(),
      status: tunnelUrl ? 'active' : 'inactive'
    });
  } catch {
    return NextResponse.json({
      url: '',
      timestamp: new Date().toISOString(),
      status: 'error'
    }, { status: 500 });
  }
}
