'use client';

import { useState } from 'react';
import { Button } from '../ui/button';
import { X } from 'lucide-react';
import { authClient } from '@/lib/auth-client';
import { useSolvesStore } from '@/store/solves';
import { useTranslations } from 'next-intl';

export function SignUpCTA() {
  const { data: session, isPending } = authClient.useSession();
  const solves = useSolvesStore((s) => s.solves);
  const [dismissed, setDismissed] = useState(false);

  const t = useTranslations('CTA');

  if (
    dismissed ||
    isPending ||
    (session && !session.user.isAnonymous) ||
    solves.length < 5
  ) {
    return null;
  }

  return (
    <div className="relative grid gap-1 rounded-xl border bg-accent px-3 py-2">
      <div className="flex items-center">
        <strong className="flex-1">{t('title')}</strong>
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
