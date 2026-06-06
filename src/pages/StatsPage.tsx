import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Charts } from '@/components/Charts';
import { StatsCards } from '@/components/StatsCards';
import { EmptyState } from '@/components/EmptyState';
import { useMovies } from '@/hooks/useMovies';

export function StatsPage() {
  const { movies, stats } = useMovies();
  const ranges = [
    { label: '0–2', count: movies.filter((m) => Number(m.avaliacao) <= 2).length },
    { label: '3–4', count: movies.filter((m) => Number(m.avaliacao) >= 3 && Number(m.avaliacao) <= 4).length },
    { label: '5–6', count: movies.filter((m) => Number(m.avaliacao) >= 5 && Number(m.avaliacao) <= 6).length },
    { label: '7–8', count: movies.filter((m) => Number(m.avaliacao) >= 7 && Number(m.avaliacao) <= 8).length },
    { label: '9–10', count: movies.filter((m) => Number(m.avaliacao) >= 9).length },
  ];
  const favoriteGenre = Object.entries(movies.reduce<Record<string, number>>((acc, m) => ({ ...acc, [m.genero]: (acc[m.genero] ?? 0) + 1 }), {})).sort((a, b) => b[1] - a[1])[0];
  const busiestYear = Object.entries(movies.reduce<Record<string, number>>((acc, m) => ({ ...acc, [m.ano]: (acc[m.ano] ?? 0) + 1 }), {})).sort((a, b) => b[1] - a[1])[0];
  return <div className="space-y-6"><div><h1 className="text-3xl font-bold tracking-tight">Estatísticas</h1><p className="text-muted-foreground">Descubra padrões nos filmes que você assistiu.</p></div><StatsCards {...stats} />{movies.length ? <><div className="grid gap-4 md:grid-cols-2"><Card><CardHeader><CardTitle>Distribuição de avaliações</CardTitle></CardHeader><CardContent className="space-y-3">{ranges.map((range) => <div key={range.label}><div className="mb-1 flex justify-between text-sm"><span>Nota {range.label}</span><span>{range.count}</span></div><div className="h-2 rounded-full bg-muted"><div className="h-2 rounded-full bg-primary" style={{ width: `${movies.length ? (range.count / movies.length) * 100 : 0}%` }} /></div></div>)}</CardContent></Card><Card><CardHeader><CardTitle>Destaques</CardTitle></CardHeader><CardContent className="space-y-4 text-sm"><p><strong>Gênero favorito:</strong> {favoriteGenre ? `${favoriteGenre[0]} (${favoriteGenre[1]} filme(s))` : '—'}</p><p><strong>Ano com mais filmes assistidos:</strong> {busiestYear ? `${busiestYear[0]} (${busiestYear[1]} filme(s))` : '—'}</p></CardContent></Card></div><Charts movies={movies} /></> : <EmptyState />}</div>;
}
