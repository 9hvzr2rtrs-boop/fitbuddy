import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const badges = ['Early Bird', 'Team Player', 'Marathoner'];

export default function DashboardPage() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      <Card className="md:col-span-2">
        <h2 className="text-xl font-semibold">Weekly Fitness Social Plan</h2>
        <ul className="mt-3 list-disc space-y-2 pl-4 text-sm text-muted-foreground">
          <li>Mon 7am: Strength session with Sam</li>
          <li>Wed 6pm: Padel doubles at Civic Courts</li>
          <li>Sat 9am: 5km social run + coffee</li>
        </ul>
      </Card>
      <Card>
        <h3 className="font-semibold">Streak & XP</h3>
        <p className="mt-2 text-sm">16 day streak · Level 8 · 3200 XP</p>
        <div className="mt-3 flex flex-wrap gap-2">{badges.map((b) => <Badge key={b}>{b}</Badge>)}</div>
      </Card>
      <Card>
        <h3 className="font-semibold">Trust Score</h3>
        <p className="mt-2 text-sm text-muted-foreground">Reliability: 97/100 · No-shows: 0 · Verified profile</p>
      </Card>
      <Card className="md:col-span-2">
        <h3 className="font-semibold">Leaderboard</h3>
        <p className="mt-2 text-sm text-muted-foreground">1. Alex (3200 XP) · 2. Sam (3010 XP) · 3. Maya (2800 XP)</p>
      </Card>
    </div>
  );
}
