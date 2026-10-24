interface PuzzleItemProps {
  color: string;
  name: string;
}

export function PuzzleItem({ color, name }: PuzzleItemProps) {
  return (
    <div className="flex min-w-0 flex-1 items-center gap-2 overflow-hidden">
      <div
        className="size-2 shrink-0 rounded-xs"
        style={{ backgroundColor: color }}
      ></div>
      <span className="min-w-0 truncate">{name}</span>
    </div>
  );
}
