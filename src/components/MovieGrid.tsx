import type { Movie } from '@/lib/supabase';
import { MovieCard } from '@/components/MovieCard';
import { Skeleton } from '@/components/ui/skeleton';
import { EmptyState } from '@/components/EmptyState';

type Props = { movies: Movie[]; loading: boolean; onDelete: (movie: Movie) => void };
export function MovieGrid({ movies, loading, onDelete }: Props) {
  if (loading) {
    return <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-64" />)}</div>;
  }
  if (!movies.length) return <EmptyState />;
  return <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{movies.map((movie) => <MovieCard key={movie.id} movie={movie} onDelete={onDelete} />)}</div>;
}
