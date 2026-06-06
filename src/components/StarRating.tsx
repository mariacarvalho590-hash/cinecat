import { Star } from 'lucide-react';
import { formatRating } from '@/lib/utils';

type Props = { value: number; showNumber?: boolean; className?: string };
export function StarRating({ value, showNumber = true, className }: Props) {
  const filled = Math.round(value / 2);
  return (
    <div className={className ?? 'flex items-center gap-1'} aria-label={`Avaliação ${formatRating(value)} de 10`}>
      {Array.from({ length: 5 }).map((_, index) => (
        <Star key={index} className={`h-4 w-4 ${index < filled ? 'fill-amber-400 text-amber-400' : 'text-muted-foreground'}`} aria-hidden="true" />
      ))}
      {showNumber ? <span className="ml-1 text-sm font-medium">{formatRating(value)}</span> : null}
    </div>
  );
}
