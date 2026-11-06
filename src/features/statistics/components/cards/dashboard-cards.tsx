import { cn } from '@/lib/cn';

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
          className="flex flex-1 flex-col gap-1 p-4 rounded-lg min-w-64 xl:min-w-0 border bg-card"
        >
          <span className="font-bold text-xs tracking-widest text-muted-foreground truncate">
            {card.label}
          </span>
          <span
            className={cn(
              'text-2xl font-bold truncate',
              card.valueSize === 'lg'
                ? 'text-3xl text-accent-foreground'
                : 'text-xl',
              card.valueFont === 'mono' && 'font-mono',
            )}
            title={card.value}
          >
            {card.value}
          </span>
          {card.subvalue && (
            <span className="text-xs text-muted-foreground truncate">
              {card.subvalue}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
