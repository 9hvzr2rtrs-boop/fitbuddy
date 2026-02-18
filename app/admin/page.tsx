import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function AdminPage() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Card>
        <h2 className="font-semibold">Moderation Queue</h2>
        <p className="mt-2 text-sm text-muted-foreground">3 reports pending review. 1 flagged activity image.</p>
        <Button className="mt-3">Review Cases</Button>
      </Card>
      <Card>
        <h2 className="font-semibold">Feature Flags</h2>
        <p className="mt-2 text-sm text-muted-foreground">ai_weekly_plan: on · qr_checkin: on · health_sync_beta: off</p>
      </Card>
    </div>
  );
}
