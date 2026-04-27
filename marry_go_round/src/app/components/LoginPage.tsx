import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router';
import { useAuth } from '../auth';
import { TextField } from './AuthFormFields';
import { AuthNotice } from './AuthNotice';
import { AuthShell } from './AuthShell';

export function LoginPage() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { login, status, isLoading, error, clearError } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    if (status === 'authenticated') {
      navigate('/', { replace: true });
    }
  }, [navigate, status]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      const user = await login({ email, password });
      if (user) {
        navigate('/', { replace: true });
      }
    } catch {
      // AuthContext owns the visible error state.
    }
  }

  return (
    <AuthShell
      title={t('auth.login.title')}
      subtitle={t('auth.login.subtitle')}
      switchLabel={t('auth.login.switchLabel')}
      switchTo="/signup"
      switchText={t('auth.login.switchText')}
    >
      <form className="space-y-5" onSubmit={handleSubmit}>
        <AuthNotice message={error} />

        <TextField
          label={t('auth.login.emailLabel')}
          name="email"
          type="email"
          value={email}
          placeholder={t('auth.login.emailPlaceholder')}
          autoComplete="email"
          required
          disabled={isLoading}
          onChange={(value) => {
            clearError();
            setEmail(value);
          }}
        />

        <TextField
          label={t('auth.login.passwordLabel')}
          name="password"
          type="password"
          value={password}
          placeholder={t('auth.login.passwordPlaceholder')}
          autoComplete="current-password"
          minLength={8}
          required
          disabled={isLoading}
          onChange={(value) => {
            clearError();
            setPassword(value);
          }}
        />

        <button
          type="submit"
          disabled={isLoading}
          className="w-full rounded-xl bg-gradient-to-r from-[#a855f7] to-[#ec4899] px-4 py-3 font-medium text-white shadow-[0_0_20px_rgba(168,85,247,0.45)] transition-all hover:shadow-[0_0_30px_rgba(168,85,247,0.65)] disabled:cursor-not-allowed disabled:opacity-65"
        >
          {isLoading ? t('auth.login.submitting') : t('auth.login.submit')}
        </button>
      </form>
    </AuthShell>
  );
}
