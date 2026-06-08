CREATE TABLE movies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  nome VARCHAR(255) NOT NULL,
  genero VARCHAR(100) NOT NULL,
  ano INTEGER NOT NULL,
  avaliacao DECIMAL(3,1) NOT NULL CHECK (avaliacao >= 0 AND avaliacao <= 10),
  comentario TEXT,
  assistido_em DATE DEFAULT CURRENT_DATE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE movies ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Usuários gerenciam seus próprios filmes"
  ON movies FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE INDEX idx_movies_user_id ON movies(user_id);
CREATE INDEX idx_movies_avaliacao ON movies(avaliacao);
CREATE INDEX idx_movies_genero ON movies(genero);
CREATE INDEX idx_movies_ano ON movies(ano);

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_movies_updated_at
  BEFORE UPDATE ON movies
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
