import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export type Movie = {
  id: string;
  user_id: string;
  nome: string;
  genero: string;
  ano: number;
  avaliacao: number;
  comentario: string | null;
  assistido_em: string | null;
  created_at: string;
  updated_at: string;
};

export type MovieInsert = Omit<Movie, 'id' | 'created_at' | 'updated_at'>;
export type MovieUpdate = Partial<Omit<Movie, 'id' | 'user_id' | 'created_at' | 'updated_at'>>;

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
});
