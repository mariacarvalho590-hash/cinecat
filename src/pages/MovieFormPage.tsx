import { FormEvent, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { GENRES, useMovies } from '@/hooks/useMovies';
import { useStore } from '@/store/useStore';
import { formatRating } from '@/lib/utils';

const currentYear = new Date().getFullYear();

export function MovieFormPage() {
  const { id } = useParams();
  const isEditing = Boolean(id);
  const navigate = useNavigate();
  const { createMovie, updateMovie, getMovie } = useMovies(false);
  const addToast = useStore((state) => state.addToast);
  const [loading, setLoading] = useState(isEditing);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ nome: '', genero: 'Ação', ano: currentYear, avaliacao: 8, comentario: '', assistido_em: new Date().toISOString().slice(0, 10) });

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    getMovie(id).then((movie) => setForm({ nome: movie.nome, genero: movie.genero, ano: movie.ano, avaliacao: Number(movie.avaliacao), comentario: movie.comentario ?? '', assistido_em: movie.assistido_em ?? '' }))
      .catch((error) => addToast({ type: 'error', title: 'Erro ao carregar filme', description: error instanceof Error ? error.message : 'Tente novamente.' }))
      .finally(() => setLoading(false));
  }, [addToast, getMovie, id]);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!form.nome.trim()) return addToast({ type: 'error', title: 'Nome obrigatório' });
    if (form.ano < 1900 || form.ano > currentYear) return addToast({ type: 'error', title: 'Ano inválido', description: `Informe um ano entre 1900 e ${currentYear}.` });
    setSaving(true);
    try {
      const payload = { ...form, nome: form.nome.trim(), avaliacao: Number(Number(form.avaliacao).toFixed(1)), comentario: form.comentario.trim() || null, assistido_em: form.assistido_em || null };
      if (id) await updateMovie(id, payload); else await createMovie(payload);
      navigate('/movies');
    } catch (error) {
      addToast({ type: 'error', title: 'Erro ao salvar filme', description: error instanceof Error ? error.message : 'Tente novamente.' });
    } finally { setSaving(false); }
  }

  if (loading) return <Skeleton className="h-[520px]" />;
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div><h1 className="text-3xl font-bold tracking-tight">{isEditing ? 'Editar Filme' : 'Adicionar Filme'}</h1><p className="text-muted-foreground">Preencha os dados manualmente. Nenhuma API externa é usada.</p></div>
      <Card><CardHeader><CardTitle>Informações do filme</CardTitle><CardDescription>Campos marcados são obrigatórios.</CardDescription></CardHeader><CardContent><form className="space-y-5" onSubmit={handleSubmit}>
        <label className="space-y-1 text-sm font-medium">Nome do filme *<Input value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} required maxLength={255} /></label>
        <div className="grid gap-4 sm:grid-cols-2"><label className="space-y-1 text-sm font-medium">Gênero *<Select value={form.genero} onChange={(e) => setForm({ ...form, genero: e.target.value })} required>{GENRES.map((genre) => <option key={genre} value={genre}>{genre}</option>)}</Select></label><label className="space-y-1 text-sm font-medium">Ano *<Input type="number" min={1900} max={currentYear} value={form.ano} onChange={(e) => setForm({ ...form, ano: Number(e.target.value) })} required /></label></div>
        <label className="space-y-2 text-sm font-medium">Avaliação * <span className="text-primary">{formatRating(form.avaliacao)}/10</span><Slider min={0} max={10} step={0.1} value={form.avaliacao} onChange={(e) => setForm({ ...form, avaliacao: Number(e.target.value) })} aria-label="Avaliação de 0 a 10" /></label>
        <label className="space-y-1 text-sm font-medium">Comentário<Textarea value={form.comentario} onChange={(e) => setForm({ ...form, comentario: e.target.value })} placeholder="O que você achou do filme?" /></label>
        <label className="space-y-1 text-sm font-medium">Data que assistiu<Input type="date" value={form.assistido_em} onChange={(e) => setForm({ ...form, assistido_em: e.target.value })} /></label>
        <div className="flex justify-end gap-2"><Button type="button" variant="outline" onClick={() => navigate('/movies')}>Cancelar</Button><Button type="submit" disabled={saving}>{saving ? 'Salvando...' : 'Salvar'}</Button></div>
      </form></CardContent></Card>
    </div>
  );
}
