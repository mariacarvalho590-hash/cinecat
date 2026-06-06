import { BarChart3, Film, Home, LogOut, PlusCircle, Settings, X } from 'lucide-react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/useAuth';
import { useStore } from '@/store/useStore';
import { cn } from '@/lib/utils';

const items = [
  { to: '/dashboard', label: 'Início', icon: Home },
  { to: '/movies', label: 'Meus Filmes', icon: Film },
  { to: '/movie/new', label: 'Adicionar Filme', icon: PlusCircle },
  { to: '/stats', label: 'Estatísticas', icon: BarChart3 },
  { to: '/settings', label: 'Configurações', icon: Settings },
];

export function Sidebar() {
  const { isSidebarOpen, closeSidebar } = useStore();
  const { signOut } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await signOut();
    closeSidebar();
    navigate('/login');
  }

  return (
    <>
      <div className={cn('fixed inset-0 z-40 bg-black/50 lg:hidden', isSidebarOpen ? 'block' : 'hidden')} onClick={closeSidebar} aria-hidden="true" />
      <aside className={cn('fixed inset-y-0 left-0 z-50 flex w-72 -translate-x-full flex-col border-r bg-card transition-transform lg:sticky lg:top-0 lg:h-screen lg:translate-x-0', isSidebarOpen && 'translate-x-0')} aria-label="Navegação principal">
        <div className="flex h-16 items-center justify-between border-b px-5">
          <div className="text-2xl font-black tracking-tight text-primary">🎬 CineCat</div>
          <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Fechar menu" onClick={closeSidebar}><X className="h-5 w-5" /></Button>
        </div>
        <nav className="flex-1 space-y-1 p-3">
          {items.map((item) => <NavLink key={item.to} to={item.to} onClick={closeSidebar} className={({ isActive }) => cn('flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-foreground', isActive && 'bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground')}><item.icon className="h-5 w-5" /> {item.label}</NavLink>)}
        </nav>
        <div className="border-t p-3">
          <Button variant="ghost" className="w-full justify-start text-muted-foreground" onClick={handleLogout}><LogOut className="h-5 w-5" /> Sair</Button>
        </div>
      </aside>
    </>
  );
}
