import Link from 'next/link';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
      <header className="border-b border-border">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 text-sm">
          <Link href="/dashboard" className="font-semibold">FitBuddy</Link>
          <div className="flex gap-4">
            <Link href="/discover">Discover</Link>
            <Link href="/activities">Activities</Link>
            <Link href="/chat">Chat</Link>
            <Link href="/admin">Admin</Link>
          </div>
        </nav>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-6">{children}</main>
    </div>
  );
}
