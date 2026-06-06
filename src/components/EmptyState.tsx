import { Film } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

type Props = { title?: string; description?: string; action?: boolean };
export function EmptyState({ title = 'Nenhum filme encontrado', description = 'Adicione seu primeiro filme ou ajuste os filtros.', action = true }: Props) {
  return (
    <div className="flex flex-col items-center justify-center rounded-lg border border-dashed bg-card p-10 text-center">
      <Film className="h-12 w-12 text-muted-foreground" />
      <h2 className="mt-4 text-xl font-semibold">{title}</h2>
      <p className="mt-2 max-w-md text-sm text-muted-foreground">{description}</p>
      {action ? <Button className="mt-6" asChild><Link to="/movie/new">Adicionar filme</Link></Button> : null}
    </div>
  );
}
