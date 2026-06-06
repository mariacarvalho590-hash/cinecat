import { Moon, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useStore } from '@/store/useStore';

export function SettingsPage() {
  const { user, theme, toggleTheme } = useStore();
  return <div className="mx-auto max-w-2xl space-y-6"><div><h1 className="text-3xl font-bold tracking-tight">Configurações</h1><p className="text-muted-foreground">Perfil e preferências de visualização.</p></div><Card><CardHeader><CardTitle>Perfil</CardTitle><CardDescription>Dados da conta autenticada pelo Supabase.</CardDescription></CardHeader><CardContent className="space-y-2 text-sm"><p><strong>Email:</strong> {user?.email}</p><p><strong>ID:</strong> <span className="break-all text-muted-foreground">{user?.id}</span></p></CardContent></Card><Card><CardHeader><CardTitle>Tema</CardTitle><CardDescription>Persistido no localStorage.</CardDescription></CardHeader><CardContent><Button variant="outline" onClick={toggleTheme}>{theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />} Usar tema {theme === 'dark' ? 'claro' : 'escuro'}</Button></CardContent></Card></div>;
}
