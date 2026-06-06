import { useEffect } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { ProtectedLayout } from '@/components/Layout';
import { Toaster } from '@/components/ui/toast';
import { useStore } from '@/store/useStore';
import { LoginPage } from '@/pages/LoginPage';
import { RegisterPage } from '@/pages/RegisterPage';
import { ForgotPasswordPage } from '@/pages/ForgotPasswordPage';
import { ResetPasswordPage } from '@/pages/ResetPasswordPage';
import { DashboardPage } from '@/pages/DashboardPage';
import { MovieListPage } from '@/pages/MovieListPage';
import { MovieFormPage } from '@/pages/MovieFormPage';
import { MovieDetailPage } from '@/pages/MovieDetailPage';
import { StatsPage } from '@/pages/StatsPage';
import { SettingsPage } from '@/pages/SettingsPage';

export default function App() {
  const theme = useStore((state) => state.theme);
  useEffect(() => {
    document.documentElement.lang = 'pt-BR';
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);
  return (
    <>
      <a href="#conteudo" className="skip-link">Pular para o conteúdo</a>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />
        <Route element={<ProtectedLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/movies" element={<MovieListPage />} />
          <Route path="/movie/new" element={<MovieFormPage />} />
          <Route path="/movie/edit/:id" element={<MovieFormPage />} />
          <Route path="/movie/:id" element={<MovieDetailPage />} />
          <Route path="/stats" element={<StatsPage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
      <Toaster />
    </>
  );
}
