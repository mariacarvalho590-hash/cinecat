import { Menu, Moon, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useStore } from '@/store/useStore';

export function Header() {
  const { user, theme, toggleTheme, toggleSidebar } = useStore();
  const emailName = user?.email?.split('@')[0] ?? 'cinéfilo';
  return (
    <header className="sticky top-0 z-30 border-b bg-background/90 backdrop-blur">
      <div className="flex h-16 items-center justify-between px-4 lg:px-8">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Abrir menu" onClick={toggleSidebar}><Menu className="h-5 w-5" /></Button>
          <div className="hidden font-bold text-primary lg:block">CineCat</div>
        </div>
        <div className="flex items-center gap-3">
          <p className="hidden text-sm text-muted-foreground sm:block">Olá, <span className="font-medium text-foreground">{emailName}</span></p>
          <Button variant="outline" size="icon" aria-label="Alternar tema claro/escuro" onClick={toggleTheme}>{theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}</Button>
        </div>
      </div>
    </header>
  );
}
