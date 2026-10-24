'use client';

import { Button } from '@/components/ui/button';
import { Check, Forward } from 'lucide-react';
import { useState } from 'react';

export function ShareButton() {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle');

  const onClick = async () => {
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
          <Forward /> Share
        </>
      ) : state === 'copied' ? (
        <>
          <Check /> Copied!
        </>
      ) : (
        <>
          <Forward /> Failed to copy!
        </>
      )}
    </Button>
  );
}
