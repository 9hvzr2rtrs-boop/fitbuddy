'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';

export default function ChatPage() {
  const [messages, setMessages] = useState(['Welcome to activity chat 👋']);
  const [value, setValue] = useState('');

  return (
    <Card>
      <div className="mb-4 space-y-2 text-sm">
        {messages.map((m, i) => <p key={i}>{m}</p>)}
      </div>
      <div className="flex gap-2">
        <Input value={value} onChange={(e) => setValue(e.target.value)} placeholder="Type a message" />
        <Button onClick={() => { if (!value) return; setMessages((v) => [...v, `${value} ✓✓`]); setValue(''); }}>Send</Button>
        <Button variant="outline" onClick={() => setMessages((v) => [...v, 'On my way 🚶'])}>On my way</Button>
      </div>
    </Card>
  );
}
