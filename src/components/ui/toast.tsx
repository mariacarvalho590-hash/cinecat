import { CheckCircle2, Info, X, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useStore } from '@/store/useStore';
import { cn } from '@/lib/utils';

export function Toaster() {
  const { toasts, removeToast } = useStore();
  return (
    <div className="fixed right-4 top-4 z-[60] flex w-[calc(100%-2rem)] max-w-sm flex-col gap-3" aria-live="polite" aria-atomic="true">
      {toasts.map((toast) => {
        const Icon = toast.type === 'success' ? CheckCircle2 : toast.type === 'error' ? XCircle : Info;
        return (
          <div key={toast.id} className={cn('flex gap-3 rounded-lg border bg-card p-4 shadow-xl', toast.type === 'error' && 'border-destructive/40')}>
            <Icon className={cn('mt-0.5 h-5 w-5', toast.type === 'success' && 'text-green-500', toast.type === 'error' && 'text-destructive', toast.type === 'info' && 'text-primary')} />
            <div className="flex-1">
              <p className="font-medium">{toast.title}</p>
              {toast.description ? <p className="text-sm text-muted-foreground">{toast.description}</p> : null}
            </div>
            <Button variant="ghost" size="icon" aria-label="Fechar notificação" onClick={() => removeToast(toast.id)}><X className="h-4 w-4" /></Button>
          </div>
        );
      })}
    </div>
  );
}
