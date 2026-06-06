import type React from 'react';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type DialogProps = {
  open: boolean;
  title: string;
  description?: string;
  children?: React.ReactNode;
  onOpenChange: (open: boolean) => void;
  footer?: React.ReactNode;
};

export function Dialog({ open, title, description, children, onOpenChange, footer }: DialogProps) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" role="dialog" aria-modal="true" aria-labelledby="dialog-title">
      <div className={cn('w-full max-w-md rounded-lg border bg-card text-card-foreground shadow-2xl')}>
        <div className="flex items-start justify-between gap-4 p-6">
          <div>
            <h2 id="dialog-title" className="text-lg font-semibold">{title}</h2>
            {description ? <p className="mt-1 text-sm text-muted-foreground">{description}</p> : null}
          </div>
          <Button variant="ghost" size="icon" aria-label="Fechar modal" onClick={() => onOpenChange(false)}><X className="h-4 w-4" /></Button>
        </div>
        {children ? <div className="px-6 pb-4">{children}</div> : null}
        {footer ? <div className="flex justify-end gap-2 border-t p-4">{footer}</div> : null}
      </div>
    </div>
  );
}
