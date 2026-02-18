import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const activities = [
  { name: 'Leg Day at 7PM', spots: '3/6', skill: 'Intermediate' },
  { name: 'Casual Football Friday', spots: '12/14', skill: 'All Levels' },
  { name: 'Padel Match - Need 2', spots: '2/4', skill: 'Advanced' }
];

export default function ActivitiesPage() {
  return (
    <div className="space-y-4">
      {activities.map((a) => (
        <Card key={a.name} className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold">{a.name}</h3>
            <p className="text-sm text-muted-foreground">{a.spots} · {a.skill}</p>
          </div>
          <Button>Join Activity</Button>
        </Card>
      ))}
    </div>
  );
}
