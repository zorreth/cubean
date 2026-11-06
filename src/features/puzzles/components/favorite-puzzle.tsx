import { useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { Star } from 'lucide-react';

import { Button } from '@/components/ui/button';
import type { Puzzle } from '@/db/schema';

import { toggleFavoritePuzzle } from '../actions';

export function FavoritePuzzle({
  puzzle,
  isFavorite,
}: {
  puzzle: Puzzle;
  isFavorite: boolean;
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const t = useTranslations('Solve.sidebar');

  const onClick = () => {
    startTransition(async () => {
      await toggleFavoritePuzzle(puzzle.id);
      router.refresh();
    });
  };

  return (
    <Button
      variant="secondary"
      size="icon"
      onClick={onClick}
      disabled={isPending}
      aria-label={isFavorite ? t('removeFavorites') : t('addFavorites')}
    >
      <Star className={isFavorite ? 'text-yellow-400 fill-yellow-400' : ''} />
    </Button>
  );
}
