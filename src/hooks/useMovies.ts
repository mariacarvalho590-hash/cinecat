import { useCallback, useEffect, useMemo, useState } from 'react';
import { supabase, type Movie, type MovieInsert, type MovieUpdate } from '@/lib/supabase';
import { useStore } from '@/store/useStore';

export const GENRES = ['Ação', 'Comédia', 'Drama', 'Terror', 'Ficção', 'Romance', 'Suspense', 'Documentário', 'Animação', 'Outro'] as const;
export type SortOption = 'rating-desc' | 'rating-asc' | 'year-desc' | 'year-asc' | 'az';

export function useMovies(autoFetch = true) {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const user = useStore((state) => state.user);
  const addToast = useStore((state) => state.addToast);

  const fetchMovies = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    setError(null);
    const { data, error: fetchError } = await supabase
      .from('movies')
      .select('*')
      .order('created_at', { ascending: false });
    if (fetchError) {
      setError(fetchError.message);
      addToast({ type: 'error', title: 'Erro ao carregar filmes', description: fetchError.message });
    } else {
      setMovies((data ?? []) as Movie[]);
    }
    setLoading(false);
  }, [addToast, user]);

  useEffect(() => {
    if (autoFetch) void fetchMovies();
  }, [autoFetch, fetchMovies]);

  const createMovie = useCallback(async (payload: Omit<MovieInsert, 'user_id'>) => {
    if (!user) throw new Error('Usuário não autenticado.');
    const { error: createError } = await supabase.from('movies').insert({ ...payload, user_id: user.id });
    if (createError) throw createError;
    addToast({ type: 'success', title: 'Filme cadastrado', description: `${payload.nome} foi adicionado ao seu catálogo.` });
    await fetchMovies();
  }, [addToast, fetchMovies, user]);

  const updateMovie = useCallback(async (id: string, payload: MovieUpdate) => {
    const { error: updateError } = await supabase.from('movies').update(payload).eq('id', id);
    if (updateError) throw updateError;
    addToast({ type: 'success', title: 'Filme atualizado', description: 'As alterações foram salvas.' });
    await fetchMovies();
  }, [addToast, fetchMovies]);

  const deleteMovie = useCallback(async (id: string) => {
    const { error: deleteError } = await supabase.from('movies').delete().eq('id', id);
    if (deleteError) throw deleteError;
    addToast({ type: 'success', title: 'Filme excluído', description: 'O registro foi removido.' });
    await fetchMovies();
  }, [addToast, fetchMovies]);

  const getMovie = useCallback(async (id: string) => {
    const { data, error: getError } = await supabase.from('movies').select('*').eq('id', id).single();
    if (getError) throw getError;
    return data as Movie;
  }, []);

  const stats = useMemo(() => {
    const total = movies.length;
    const average = total ? movies.reduce((acc, movie) => acc + Number(movie.avaliacao), 0) / total : 0;
    const best = total ? [...movies].sort((a, b) => Number(b.avaliacao) - Number(a.avaliacao))[0] : null;
    const worst = total ? [...movies].sort((a, b) => Number(a.avaliacao) - Number(b.avaliacao))[0] : null;
    return { total, average, best, worst };
  }, [movies]);

  return { movies, loading, error, stats, fetchMovies, createMovie, updateMovie, deleteMovie, getMovie };
}
