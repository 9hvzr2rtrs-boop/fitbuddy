import Link from 'next/link';
import { Dumbbell, MapPinned, MessageCircleHeart } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function MarketingPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12">
      <section className="space-y-5 text-center">
        <h1 className="text-4xl font-bold md:text-6xl">FitBuddy</h1>
        <p className="mx-auto max-w-2xl text-muted-foreground">Find your training partners, join nearby activities, and build a reliable fitness crew.</p>
        <div className="flex justify-center gap-3">
          <Button asChild><Link href="/dashboard">Enter App</Link></Button>
          <Button variant="outline">Watch Demo</Button>
        </div>
      </section>
      <section className="mt-12 grid gap-4 md:grid-cols-3">
        <Card><Dumbbell className="mb-2"/>AI match engine for goals, time overlap, and skill fit.</Card>
        <Card><MessageCircleHeart className="mb-2"/>Real-time chat with read receipts and on-my-way pings.</Card>
        <Card><MapPinned className="mb-2"/>Map discovery for live workouts, parks, and activity heatzones.</Card>
      </section>
    </main>
  );
}
