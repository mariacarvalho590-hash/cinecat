import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AuthShell } from '@/pages/LoginPage';
import { useAuth } from '@/hooks/useAuth';
import { useStore } from '@/store/useStore';

export function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const { forgotPassword } = useAuth();
  const addToast = useStore((state) => state.addToast);
  async function handleSubmit(event: FormEvent) {
    event.preventDefault(); setLoading(true);
    try { await forgotPassword(email); }
    catch (error) { addToast({ type: 'error', title: 'Erro ao enviar email', description: error instanceof Error ? error.message : 'Tente novamente.' }); }
    finally { setLoading(false); }
  }
  return <AuthShell><Card><CardHeader><CardTitle>Recuperar senha</CardTitle><CardDescription>Informe seu email para receber o link de recuperação.</CardDescription></CardHeader><CardContent><form className="space-y-4" onSubmit={handleSubmit}><label className="space-y-1 text-sm font-medium">Email<Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" /></label><Button className="w-full" disabled={loading}>{loading ? 'Enviando...' : 'Enviar email de recuperação'}</Button></form><p className="mt-4 text-center text-sm"><Link className="text-primary hover:underline" to="/login">Voltar ao login</Link></p></CardContent></Card></AuthShell>;
}
