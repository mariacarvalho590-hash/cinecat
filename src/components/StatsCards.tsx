import { Film, Star, TrendingDown, Trophy } from 'lucide-react';
import type { Movie } from '@/lib/supabase';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatRating } from '@/lib/utils';

type Props = { total: number; average: number; best: Movie | null; worst: Movie | null };
export function StatsCards({ total, average, best, worst }: Props) {
  const cards = [
    { title: 'Total de filmes', value: total.toString(), detail: 'cadastrados', icon: Film },
    { title: 'Média geral', value: formatRating(average), detail: 'de 10 pontos', icon: Star },
    { title: 'Melhor avaliação', value: best ? formatRating(Number(best.avaliacao)) : '—', detail: best?.nome ?? 'Sem dados', icon: Trophy },
    { title: 'Pior avaliação', value: worst ? formatRating(Number(worst.avaliacao)) : '—', detail: worst?.nome ?? 'Sem dados', icon: TrendingDown },
  ];
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => <Card key={card.title}><CardHeader className="flex flex-row items-center justify-between pb-2"><CardTitle className="text-sm font-medium text-muted-foreground">{card.title}</CardTitle><card.icon className="h-5 w-5 text-primary" /></CardHeader><CardContent><div className="text-3xl font-bold">{card.value}</div><p className="mt-1 truncate text-sm text-muted-foreground">{card.detail}</p></CardContent></Card>)}
    </div>
  );
}
