import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const feed = await prisma.activity.findMany({
    where: { isPublic: true },
    select: { id: true, title: true, sport: true, startsAt: true, latitude: true, longitude: true, locationName: true },
    orderBy: { startsAt: 'asc' }
  });
  return NextResponse.json({ map: feed, heatmap: feed.map((f) => ({ lat: f.latitude, lng: f.longitude, weight: 1 })) });
}
