'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { X } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { useSolvesStore } from '@/features/solves/store';

import { authClient } from '../auth-client';

export function SignUpCTA() {
  const { data: session, isPending } = authClient.useSession();
  const solves = useSolvesStore((s) => s.solves);
  const [dismissed, setDismissed] = useState(false);

  const t = useTranslations('Auth.signUpPrompt');

  if (
    dismissed ||
    isPending ||
    (session && !session.user.isAnonymous) ||
    solves.length < 5
  ) {
    return null;
  }

  return (
    <div className="relative grid gap-0.5 rounded-xl border bg-accent px-3 py-2">
      <div className="flex items-center">
        <strong className="text-sm flex-1">{t('title')}</strong>
        <Button
          size="icon-sm"
          variant="ghost"
          aria-label={t('closeLabel')}
          onClick={() => setDismissed(true)}
        >
          <X />
        </Button>
      </div>

      <p className="text-sm text-muted-foreground">{t('description')}</p>
    </div>
  );
}
