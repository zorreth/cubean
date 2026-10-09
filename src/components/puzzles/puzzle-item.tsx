interface PuzzleItemProps {
  color: string;
  name: string;
}

export function PuzzleItem({ color, name }: PuzzleItemProps) {
  return (
    <div className="flex gap-2 items-center">
      <div
        className="size-2 rounded-xs"
        style={{ backgroundColor: color }}
      ></div>
      <span>{name}</span>
    </div>
  );
}
