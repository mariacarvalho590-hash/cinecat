import { Link } from 'react-router-dom';
import { PlusCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { StatsCards } from '@/components/StatsCards';
import { Charts } from '@/components/Charts';
import { Skeleton } from '@/components/ui/skeleton';
import { EmptyState } from '@/components/EmptyState';
import { ErrorState } from '@/components/ErrorState';
import { useMovies } from '@/hooks/useMovies';

export function DashboardPage() {
  const { movies, loading, error, stats, fetchMovies } = useMovies();
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div><h1 className="text-3xl font-bold tracking-tight">Dashboard</h1><p className="text-muted-foreground">Resumo do seu catálogo pessoal.</p></div>
        <Button asChild><Link to="/movie/new"><PlusCircle className="h-4 w-4" /> Adicionar filme</Link></Button>
      </div>
      {loading ? <Skeleton className="h-36" /> : error ? <ErrorState message={error} onRetry={fetchMovies} /> : <StatsCards {...stats} />}
      {!loading && !error && (movies.length ? <Charts movies={movies} /> : <EmptyState title="Seu catálogo ainda está vazio" description="Cadastre filmes manualmente e acompanhe suas estatísticas aqui." />)}
    </div>
  );
}
