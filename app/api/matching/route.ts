import { NextRequest, NextResponse } from 'next/server';
import { calculateCompatibility } from '@/lib/matching';

export async function POST(req: NextRequest) {
  const body = await req.json();
  const score = calculateCompatibility(body);
  return NextResponse.json({ compatibilityScore: score, tier: score > 85 ? 'best-match' : 'good-match' });
}
