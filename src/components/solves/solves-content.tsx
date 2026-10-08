import { Separator } from '../ui/separator';

export function SolvesContent() {
  const stats = [
    { label: 'BEST', value: '0.91' },
    { label: 'MEAN', value: '0.91' },
    { label: 'AO5', value: '—' },
    { label: 'AO12', value: '—' },
  ];

  return (
    <div>
      <div className="grid grid-cols-2 gap-2 p-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="flex flex-col gap-1 p-2 rounded-lg border bg-accent"
          >
            <span className="font-bold text-xs tracking-widest text-muted-foreground">
              {s.label}
            </span>
            <span className="text-lg font-mono">{s.value}</span>
          </div>
        ))}
      </div>

      <Separator />
    </div>
  );
}
