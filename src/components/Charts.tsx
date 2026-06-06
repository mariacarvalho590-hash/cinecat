import { Bar, BarChart, CartesianGrid, Cell, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import type { Movie } from '@/lib/supabase';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

type Props = { movies: Movie[] };
const COLORS = ['#f97316', '#f59e0b', '#22c55e', '#3b82f6', '#a855f7', '#ec4899', '#ef4444', '#14b8a6'];

export function Charts({ movies }: Props) {
  const byGenre = Object.values(movies.reduce<Record<string, { genero: string; total: number }>>((acc, movie) => {
    acc[movie.genero] = acc[movie.genero] ?? { genero: movie.genero, total: 0 };
    acc[movie.genero].total += 1;
    return acc;
  }, {})).sort((a, b) => b.total - a.total);

  const byYear = Object.values(movies.reduce<Record<number, { ano: number; total: number; soma: number; media: number }>>((acc, movie) => {
    acc[movie.ano] = acc[movie.ano] ?? { ano: movie.ano, total: 0, soma: 0, media: 0 };
    acc[movie.ano].total += 1;
    acc[movie.ano].soma += Number(movie.avaliacao);
    acc[movie.ano].media = Number((acc[movie.ano].soma / acc[movie.ano].total).toFixed(1));
    return acc;
  }, {})).sort((a, b) => a.ano - b.ano);

  return (
    <div className="grid gap-4 xl:grid-cols-2">
      <Card>
        <CardHeader><CardTitle>Filmes por gênero</CardTitle></CardHeader>
        <CardContent className="h-80">
          <ResponsiveContainer width="100%" height="100%"><BarChart data={byGenre}><CartesianGrid strokeDasharray="3 3" opacity={0.2} /><XAxis dataKey="genero" /><YAxis allowDecimals={false} /><Tooltip /><Bar dataKey="total" radius={[8, 8, 0, 0]}>{byGenre.map((_, index) => <Cell key={index} fill={COLORS[index % COLORS.length]} />)}</Bar></BarChart></ResponsiveContainer>
        </CardContent>
      </Card>
      <Card>
        <CardHeader><CardTitle>Avaliação média por ano</CardTitle></CardHeader>
        <CardContent className="h-80">
          <ResponsiveContainer width="100%" height="100%"><LineChart data={byYear}><CartesianGrid strokeDasharray="3 3" opacity={0.2} /><XAxis dataKey="ano" /><YAxis domain={[0, 10]} /><Tooltip /><Line type="monotone" dataKey="media" stroke="#f97316" strokeWidth={3} dot={{ r: 5 }} /></LineChart></ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
