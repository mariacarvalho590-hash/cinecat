import { useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { useStore } from '@/store/useStore';

export function useAuth() {
  const { session, user, isAuthLoading, setAuth, setAuthLoading, addToast } = useStore();

  useEffect(() => {
    let mounted = true;
    supabase.auth.getSession().then(({ data }) => {
      if (!mounted) return;
      setAuth(data.session);
      setAuthLoading(false);
    });

    const { data: subscription } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setAuth(nextSession);
      setAuthLoading(false);
    });

    return () => {
      mounted = false;
      subscription.subscription.unsubscribe();
    };
  }, [setAuth, setAuthLoading]);

  async function signIn(email: string, password: string) {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
    addToast({ type: 'success', title: 'Bem-vindo(a)!', description: 'Login realizado com sucesso.' });
  }

  async function signUp(email: string, password: string) {
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { emailRedirectTo: `${window.location.origin}/dashboard` },
    });
    if (error) throw error;
    addToast({ type: 'success', title: 'Conta criada', description: 'Verifique seu email se a confirmação estiver habilitada.' });
  }

  async function signOut() {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    addToast({ type: 'info', title: 'Você saiu', description: 'Sessão encerrada com segurança.' });
  }

  async function forgotPassword(email: string) {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    if (error) throw error;
    addToast({ type: 'success', title: 'Email enviado', description: 'Confira sua caixa de entrada.' });
  }

  async function resetPassword(password: string) {
    const { error } = await supabase.auth.updateUser({ password });
    if (error) throw error;
    addToast({ type: 'success', title: 'Senha redefinida', description: 'Use sua nova senha no próximo acesso.' });
  }

  return { session, user, isAuthLoading, signIn, signUp, signOut, forgotPassword, resetPassword };
}
