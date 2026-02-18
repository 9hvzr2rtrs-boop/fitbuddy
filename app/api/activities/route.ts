import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const activities = await prisma.activity.findMany({
    where: { isPublic: true },
    include: { participants: true },
    orderBy: { startsAt: 'asc' },
    take: 20
  });
  return NextResponse.json(activities);
}

export async function POST(req: NextRequest) {
  const data = await req.json();
  const created = await prisma.activity.create({ data });
  return NextResponse.json(created, { status: 201 });
}
