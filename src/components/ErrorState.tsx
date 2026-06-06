import { AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';

type Props = { message: string; onRetry?: () => void };
export function ErrorState({ message, onRetry }: Props) {
  return (
    <div className="rounded-lg border border-destructive/40 bg-destructive/5 p-6 text-center">
      <AlertTriangle className="mx-auto h-10 w-10 text-destructive" />
      <h2 className="mt-3 text-lg font-semibold">Algo deu errado</h2>
      <p className="mt-1 text-sm text-muted-foreground">{message}</p>
      {onRetry ? <Button className="mt-4" variant="outline" onClick={onRetry}>Tentar novamente</Button> : null}
    </div>
  );
}
