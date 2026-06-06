import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Edit, Trash2 } from 'lucide-react';
import type { Movie } from '@/lib/supabase';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog } from '@/components/ui/dialog';
import { Skeleton } from '@/components/ui/skeleton';
import { StarRating } from '@/components/StarRating';
import { ErrorState } from '@/components/ErrorState';
import { useMovies } from '@/hooks/useMovies';
import { formatDate } from '@/lib/utils';

export function MovieDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getMovie, deleteMovie } = useMovies(false);
  const [movie, setMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [confirm, setConfirm] = useState(false);

  useEffect(() => {
    if (!id) return;
    getMovie(id).then(setMovie).catch((err) => setError(err instanceof Error ? err.message : 'Filme não encontrado.')).finally(() => setLoading(false));
  }, [getMovie, id]);

  async function handleDelete() { if (!id) return; await deleteMovie(id); navigate('/movies'); }
  if (loading) return <Skeleton className="h-96" />;
  if (error || !movie) return <ErrorState message={error ?? 'Filme não encontrado.'} />;
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Button variant="ghost" asChild><Link to="/movies"><ArrowLeft className="h-4 w-4" /> Voltar</Link></Button>
      <Card><CardHeader><div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between"><div><Badge className="mb-3">{movie.genero}</Badge><CardTitle className="text-3xl">{movie.nome}</CardTitle><p className="mt-2 text-muted-foreground">{movie.ano} • Assistido em {formatDate(movie.assistido_em)}</p></div><StarRating value={Number(movie.avaliacao)} className="flex items-center gap-1 text-lg" /></div></CardHeader><CardContent className="space-y-6"><section><h2 className="font-semibold">Comentário</h2><p className="mt-2 whitespace-pre-line rounded-lg bg-muted p-4 text-sm">{movie.comentario || 'Sem comentário.'}</p></section><div className="flex gap-2"><Button asChild><Link to={`/movie/edit/${movie.id}`}><Edit className="h-4 w-4" /> Editar</Link></Button><Button variant="destructive" onClick={() => setConfirm(true)}><Trash2 className="h-4 w-4" /> Excluir</Button></div></CardContent></Card>
      <Dialog open={confirm} onOpenChange={setConfirm} title="Excluir filme?" description="Esta ação não pode ser desfeita." footer={<><Button variant="outline" onClick={() => setConfirm(false)}>Cancelar</Button><Button variant="destructive" onClick={handleDelete}>Excluir</Button></>} />
    </div>
  );
}
