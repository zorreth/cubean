'use client';

import { useState } from 'react';
import { Button } from '../ui/button';
import { ChevronDown, X } from 'lucide-react';
import { authClient } from '@/lib/auth-client';
import { useSolvesStore } from '@/store/solves';

export function SignUpCTA() {
  const { data: session, isPending } = authClient.useSession();
  const solves = useSolvesStore((s) => s.solves);
  const [dismissed, setDismissed] = useState(false);

  if (
    dismissed ||
    isPending ||
    (session && !session.user.isAnonymous) ||
    solves.length < 5
  ) {
    return null;
  }

  return (
    <div className="relative grid gap-1 rounded-xl border bg-accent p-3 py-2">
      <div className="flex items-center">
        <strong className="flex-1">Enjoying Cubean?</strong>
        <Button
          size="icon-sm"
          variant="ghost"
          aria-label="Dismiss sign-up prompt"
          onClick={() => setDismissed(true)}
        >
          <X />
        </Button>
      </div>

      <p className="text-sm text-muted-foreground">
        Sign up to sync your solves, get a public profile, and track your
        progress.
      </p>

      <ChevronDown size={18} className="mx-auto text-muted-foreground" />
    </div>
  );
}
