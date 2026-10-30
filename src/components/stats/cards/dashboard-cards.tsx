import { cn } from '@/lib/utils';

export interface DashboardCard {
  label?: string;
  value?: string;
  valueSize?: 'default' | 'lg';
  valueFont?: 'default' | 'mono';
  subvalue?: string;
}

export function DashboardCards({ cards }: { cards: DashboardCard[] }) {
  return (
    <div className="flex gap-4 overflow-x-auto scrollbar-none">
      {cards.map((card) => (
        <div
          key={card.label}
          className="flex flex-1 flex-col gap-1 p-4 rounded-lg min-w-36 border bg-card"
        >
          <span className="font-bold text-xs tracking-widest text-muted-foreground">
            {card.label}
          </span>
          <span
            className={cn(
              'text-2xl font-bold',
              card.valueSize === 'lg'
                ? 'text-3xl text-accent-foreground'
                : 'text-xl',
              card.valueFont === 'mono' && 'font-mono',
            )}
          >
            {card.value}
          </span>
          {card.subvalue && (
            <span className="text-xs text-muted-foreground">
              {card.subvalue}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
