import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    status: 'Socket.io should run in a dedicated realtime service in production.',
    endpoint: process.env.REALTIME_URL || 'ws://localhost:4001'
  });
}
