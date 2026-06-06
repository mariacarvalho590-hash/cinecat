import { useMemo, useState } from 'react';
import { Download, PlusCircle, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Movie } from '@/lib/supabase';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Dialog } from '@/components/ui/dialog';
import { MovieGrid } from '@/components/MovieGrid';
import { ErrorState } from '@/components/ErrorState';
import { useMovies, type SortOption } from '@/hooks/useMovies';

export function MovieListPage() {
  const { movies, loading, error, fetchMovies, deleteMovie } = useMovies();
  const [search, setSearch] = useState('');
  const [genre, setGenre] = useState('all');
  const [year, setYear] = useState('all');
  const [sort, setSort] = useState<SortOption>('rating-desc');
  const [movieToDelete, setMovieToDelete] = useState<Movie | null>(null);
  const [deleting, setDeleting] = useState(false);

  const years = useMemo(() => [...new Set(movies.map((movie) => movie.ano))].sort((a, b) => b - a), [movies]);
  const genres = useMemo(() => [...new Set(movies.map((movie) => movie.genero))].sort(), [movies]);
  const filtered = useMemo(() => {
    const byFilter = movies.filter((movie) => {
      const matchesSearch = movie.nome.toLowerCase().includes(search.toLowerCase());
      const matchesGenre = genre === 'all' || movie.genero === genre;
      const matchesYear = year === 'all' || movie.ano === Number(year);
      return matchesSearch && matchesGenre && matchesYear;
    });
    return [...byFilter].sort((a, b) => {
      if (sort === 'rating-desc') return Number(b.avaliacao) - Number(a.avaliacao);
      if (sort === 'rating-asc') return Number(a.avaliacao) - Number(b.avaliacao);
      if (sort === 'year-desc') return b.ano - a.ano;
      if (sort === 'year-asc') return a.ano - b.ano;
      return a.nome.localeCompare(b.nome, 'pt-BR');
    });
  }, [genre, movies, search, sort, year]);

  async function confirmDelete() {
    if (!movieToDelete) return;
    setDeleting(true);
    try { await deleteMovie(movieToDelete.id); setMovieToDelete(null); }
    finally { setDeleting(false); }
  }

  function exportData(format: 'json' | 'csv') {
    const filename = `cinecat-filmes.${format}`;
    const content = format === 'json'
      ? JSON.stringify(filtered, null, 2)
      : ['nome,genero,ano,avaliacao,comentario,assistido_em', ...filtered.map((m) => [m.nome, m.genero, m.ano, m.avaliacao, m.comentario ?? '', m.assistido_em ?? ''].map((v) => `"${String(v).replace(/"/g, '""')}"`).join(','))].join('\n');
    const blob = new Blob([content], { type: format === 'json' ? 'application/json' : 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob); link.download = filename; link.click(); URL.revokeObjectURL(link.href);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><div><h1 className="text-3xl font-bold tracking-tight">Meus Filmes</h1><p className="text-muted-foreground">Busque, filtre, ordene e gerencie seu catálogo.</p></div><Button asChild><Link to="/movie/new"><PlusCircle className="h-4 w-4" /> Adicionar filme</Link></Button></div>
      <div className="grid gap-3 rounded-lg border bg-card p-4 md:grid-cols-2 xl:grid-cols-6">
        <div className="relative xl:col-span-2"><Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-muted-foreground" /><Input className="pl-9" placeholder="Buscar por nome" value={search} onChange={(e) => setSearch(e.target.value)} aria-label="Buscar por nome" /></div>
        <Select aria-label="Filtrar por gênero" value={genre} onChange={(e) => setGenre(e.target.value)}><option value="all">Todos os gêneros</option>{genres.map((g) => <option key={g} value={g}>{g}</option>)}</Select>
        <Select aria-label="Filtrar por ano" value={year} onChange={(e) => setYear(e.target.value)}><option value="all">Todos os anos</option>{years.map((y) => <option key={y} value={y}>{y}</option>)}</Select>
        <Select aria-label="Ordenar filmes" value={sort} onChange={(e) => setSort(e.target.value as SortOption)}><option value="rating-desc">Melhor avaliação</option><option value="rating-asc">Pior avaliação</option><option value="year-desc">Mais recentes</option><option value="year-asc">Mais antigos</option><option value="az">A-Z</option></Select>
        <div className="flex gap-2"><Button className="flex-1" variant="outline" onClick={() => exportData('json')}><Download className="h-4 w-4" /> JSON</Button><Button className="flex-1" variant="outline" onClick={() => exportData('csv')}>CSV</Button></div>
      </div>
      {error ? <ErrorState message={error} onRetry={fetchMovies} /> : <MovieGrid movies={filtered} loading={loading} onDelete={setMovieToDelete} />}
      <Dialog open={!!movieToDelete} onOpenChange={(open) => !open && setMovieToDelete(null)} title="Excluir filme?" description={`Esta ação removerá "${movieToDelete?.nome ?? ''}" permanentemente.`} footer={<><Button variant="outline" onClick={() => setMovieToDelete(null)}>Cancelar</Button><Button variant="destructive" onClick={confirmDelete} disabled={deleting}>{deleting ? 'Excluindo...' : 'Excluir'}</Button></>} />
    </div>
  );
}
