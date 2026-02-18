import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export default function SignInPage() {
  return (
    <div className="mx-auto mt-20 max-w-sm">
      <Card className="space-y-3">
        <h1 className="text-xl font-semibold">Sign in to FitBuddy</h1>
        <Button className="w-full">Continue with Google</Button>
        <Button variant="outline" className="w-full">Continue with Apple</Button>
        <Button variant="ghost" className="w-full">Email Magic Link</Button>
      </Card>
    </div>
  );
}
