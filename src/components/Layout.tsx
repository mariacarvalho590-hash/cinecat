import { Navigate, Outlet } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Sidebar } from '@/components/Sidebar';
import { Skeleton } from '@/components/ui/skeleton';
import { useAuth } from '@/hooks/useAuth';

export function ProtectedLayout() {
  const { session, isAuthLoading } = useAuth();
  if (isAuthLoading) return <div className="container flex min-h-screen items-center justify-center"><Skeleton className="h-24 w-full max-w-lg" /></div>;
  if (!session) return <Navigate to="/login" replace />;
  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[18rem_1fr]">
      <Sidebar />
      <div className="min-w-0">
        <Header />
        <main id="conteudo" className="p-4 lg:p-8"><Outlet /></main>
      </div>
    </div>
  );
}
