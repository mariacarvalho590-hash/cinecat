import { FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/hooks/useAuth';
import { useStore } from '@/store/useStore';
import { AuthShell } from '@/pages/LoginPage';

export function RegisterPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [loading, setLoading] = useState(false);
  const { signUp } = useAuth();
  const addToast = useStore((state) => state.addToast);
  const navigate = useNavigate();
  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (password.length < 6) return addToast({ type: 'error', title: 'Senha fraca', description: 'Use no mínimo 6 caracteres.' });
    if (password !== confirm) return addToast({ type: 'error', title: 'Senhas diferentes', description: 'Confirme a mesma senha.' });
    setLoading(true);
    try { await signUp(email, password); navigate('/dashboard'); }
    catch (error) { addToast({ type: 'error', title: 'Erro ao criar conta', description: error instanceof Error ? error.message : 'Tente novamente.' }); }
    finally { setLoading(false); }
  }
  return <AuthShell><Card><CardHeader><CardTitle>Criar conta</CardTitle><CardDescription>Comece a montar seu catálogo CineCat.</CardDescription></CardHeader><CardContent><form className="space-y-4" onSubmit={handleSubmit}><label className="space-y-1 text-sm font-medium">Email<Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" /></label><label className="space-y-1 text-sm font-medium">Senha<Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} minLength={6} required autoComplete="new-password" /></label><label className="space-y-1 text-sm font-medium">Confirmar senha<Input type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} minLength={6} required autoComplete="new-password" /></label><Button className="w-full" disabled={loading}>{loading ? 'Criando...' : 'Criar conta'}</Button></form><p className="mt-4 text-center text-sm text-muted-foreground">Já tem conta? <Link className="text-primary hover:underline" to="/login">Entrar</Link></p></CardContent></Card></AuthShell>;
}
