import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(req: NextRequest) {
  const activityId = req.nextUrl.searchParams.get('activityId');
  if (!activityId) return NextResponse.json({ error: 'activityId required' }, { status: 400 });
  const messages = await prisma.message.findMany({ where: { activityId }, orderBy: { createdAt: 'asc' }, take: 100 });
  return NextResponse.json(messages);
}

export async function POST(req: NextRequest) {
  const data = await req.json();
  const message = await prisma.message.create({ data });
  return NextResponse.json(message, { status: 201 });
}
