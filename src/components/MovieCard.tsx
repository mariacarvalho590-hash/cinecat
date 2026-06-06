import { Calendar, Edit, Eye, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Movie } from '@/lib/supabase';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { StarRating } from '@/components/StarRating';
import { formatDate } from '@/lib/utils';

type Props = { movie: Movie; onDelete: (movie: Movie) => void };
export function MovieCard({ movie, onDelete }: Props) {
  return (
    <Card className="flex h-full flex-col overflow-hidden">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <CardTitle className="line-clamp-2">{movie.nome}</CardTitle>
          <Badge>{movie.genero}</Badge>
        </div>
      </CardHeader>
      <CardContent className="flex-1 space-y-3">
        <div className="flex items-center gap-2 text-sm text-muted-foreground"><Calendar className="h-4 w-4" /> {movie.ano} • Assistido em {formatDate(movie.assistido_em)}</div>
        <StarRating value={Number(movie.avaliacao)} />
        {movie.comentario ? <p className="line-clamp-3 text-sm text-muted-foreground">“{movie.comentario}”</p> : <p className="text-sm text-muted-foreground">Sem comentário.</p>}
      </CardContent>
      <CardFooter className="grid grid-cols-3 gap-2">
        <Button variant="outline" size="sm" asChild><Link aria-label={`Ver detalhes de ${movie.nome}`} to={`/movie/${movie.id}`}><Eye className="h-4 w-4" /> Ver</Link></Button>
        <Button variant="secondary" size="sm" asChild><Link aria-label={`Editar ${movie.nome}`} to={`/movie/edit/${movie.id}`}><Edit className="h-4 w-4" /> Editar</Link></Button>
        <Button variant="destructive" size="sm" aria-label={`Excluir ${movie.nome}`} onClick={() => onDelete(movie)}><Trash2 className="h-4 w-4" /> Excluir</Button>
      </CardFooter>
    </Card>
  );
}
