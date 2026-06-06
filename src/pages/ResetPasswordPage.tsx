import { FormEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AuthShell } from '@/pages/LoginPage';
import { useAuth } from '@/hooks/useAuth';
import { useStore } from '@/store/useStore';

export function ResetPasswordPage() {
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [loading, setLoading] = useState(false);
  const { resetPassword } = useAuth();
  const addToast = useStore((state) => state.addToast);
  const navigate = useNavigate();
  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (password.length < 6) return addToast({ type: 'error', title: 'Senha fraca', description: 'Use no mínimo 6 caracteres.' });
    if (password !== confirm) return addToast({ type: 'error', title: 'Senhas diferentes', description: 'Confirme a mesma senha.' });
    setLoading(true);
    try { await resetPassword(password); navigate('/dashboard'); }
    catch (error) { addToast({ type: 'error', title: 'Erro ao redefinir senha', description: error instanceof Error ? error.message : 'Tente novamente.' }); }
    finally { setLoading(false); }
  }
  return <AuthShell><Card><CardHeader><CardTitle>Redefinir senha</CardTitle><CardDescription>Crie uma nova senha de acesso.</CardDescription></CardHeader><CardContent><form className="space-y-4" onSubmit={handleSubmit}><label className="space-y-1 text-sm font-medium">Nova senha<Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} minLength={6} required autoComplete="new-password" /></label><label className="space-y-1 text-sm font-medium">Confirmar senha<Input type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} minLength={6} required autoComplete="new-password" /></label><Button className="w-full" disabled={loading}>{loading ? 'Salvando...' : 'Redefinir senha'}</Button></form></CardContent></Card></AuthShell>;
}
