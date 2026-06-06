import type React from 'react';
import { FormEvent, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { Film } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/hooks/useAuth';
import { useStore } from '@/store/useStore';

export function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { signIn, session } = useAuth();
  const addToast = useStore((state) => state.addToast);
  const navigate = useNavigate();
  if (session) return <Navigate to="/dashboard" replace />;
  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setLoading(true);
    try { await signIn(email, password); navigate('/dashboard'); }
    catch (error) { addToast({ type: 'error', title: 'Erro no login', description: error instanceof Error ? error.message : 'Tente novamente.' }); }
    finally { setLoading(false); }
  }
  return <AuthShell><Card><CardHeader className="text-center"><Film className="mx-auto h-10 w-10 text-primary" /><CardTitle>Entrar no CineCat</CardTitle><CardDescription>Acesse seu catálogo pessoal de filmes.</CardDescription></CardHeader><CardContent><form className="space-y-4" onSubmit={handleSubmit}><label className="space-y-1 text-sm font-medium">Email<Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" /></label><label className="space-y-1 text-sm font-medium">Senha<Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="current-password" /></label><Button className="w-full" disabled={loading}>{loading ? 'Entrando...' : 'Entrar'}</Button></form><div className="mt-4 flex justify-between text-sm"><Link className="text-primary hover:underline" to="/forgot-password">Esqueceu a senha?</Link><Link className="text-primary hover:underline" to="/register">Criar conta</Link></div></CardContent></Card></AuthShell>;
}

export function AuthShell({ children }: { children: React.ReactNode }) {
  return <main className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top_left,rgba(249,115,22,.18),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(245,158,11,.18),transparent_30%)] p-4"><div className="w-full max-w-md">{children}</div></main>;
}
