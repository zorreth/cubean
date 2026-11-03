'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Check, Forward } from 'lucide-react';

import { Button } from '@/components/ui/button';

export function ShareButton() {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle');

  const t = useTranslations('Profile.share');

  const onClick = async () => {
    if (state !== 'idle') return;

    try {
      await navigator.clipboard.writeText(window.location.href);
      setState('copied');
      setTimeout(() => setState('idle'), 2000);
    } catch (error) {
      console.error(error);
      setState('failed');
    }
  };

  return (
    <Button onClick={onClick} size="lg" className="flex flex-1">
      {state === 'idle' ? (
        <>
          <Forward /> {t('share')}
        </>
      ) : state === 'copied' ? (
        <>
          <Check /> {t('copied')}
        </>
      ) : (
        <>
          <Forward /> {t('error')}
        </>
      )}
    </Button>
  );
}
