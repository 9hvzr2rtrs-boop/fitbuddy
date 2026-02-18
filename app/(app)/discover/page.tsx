'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Confetti from 'react-confetti';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

const candidates = [
  { id: 1, name: 'Maya', sport: 'Padel + Gym', compatibility: 92 },
  { id: 2, name: 'Jon', sport: 'Football', compatibility: 85 },
  { id: 3, name: 'Priya', sport: 'Running', compatibility: 88 }
];

export default function DiscoverPage() {
  const [index, setIndex] = useState(0);
  const [matched, setMatched] = useState(false);
  const person = candidates[index];

  if (!person) {
    return <Card>All caught up. Come back later for more buddy recommendations.</Card>;
  }

  const choose = (yes: boolean) => {
    if (yes && person.compatibility > 90) setMatched(true);
    setTimeout(() => setMatched(false), 1000);
    setIndex((v) => v + 1);
  };

  return (
    <div className="mx-auto max-w-md">
      {matched && <Confetti recycle={false} numberOfPieces={120} />}
      <AnimatePresence mode="wait">
        <motion.div key={person.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
          <Card className="space-y-3">
            <h2 className="text-2xl font-bold">{person.name}</h2>
            <p className="text-sm text-muted-foreground">{person.sport}</p>
            <p className="text-sm">Compatibility: <b>{person.compatibility}%</b></p>
            <div className="flex gap-3">
              <Button variant="outline" onClick={() => choose(false)}>Skip</Button>
              <Button onClick={() => choose(true)}>Interested</Button>
            </div>
          </Card>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
