import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router';
import { useAuth } from '../auth';
import { TextAreaField, TextField } from './AuthFormFields';
import { AuthNotice } from './AuthNotice';
import { AuthShell } from './AuthShell';

export function SignupPage() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { signup, status, isLoading, error, clearError } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [nickname, setNickname] = useState('');
  const [bio, setBio] = useState('');
  const [interests, setInterests] = useState('');

  useEffect(() => {
    if (status === 'authenticated') {
      navigate('/', { replace: true });
    }
  }, [navigate, status]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      const user = await signup({ email, password, nickname, bio, interests });
      if (user) {
        navigate('/', { replace: true });
      }
    } catch {
      // AuthContext owns the visible error state.
    }
  }

  return (
    <AuthShell
      title={t('auth.signup.title')}
      subtitle={t('auth.signup.subtitle')}
      switchLabel={t('auth.signup.switchLabel')}
      switchTo="/login"
      switchText={t('auth.signup.switchText')}
    >
      <form className="space-y-5" onSubmit={handleSubmit}>
        <AuthNotice message={error} />

        <TextField
          label={t('auth.signup.emailLabel')}
          name="email"
          type="email"
          value={email}
          placeholder={t('auth.signup.emailPlaceholder')}
          autoComplete="email"
          required
          disabled={isLoading}
          onChange={(value) => {
            clearError();
            setEmail(value);
          }}
        />

        <TextField
          label={t('auth.signup.passwordLabel')}
          name="password"
          type="password"
          value={password}
          placeholder={t('auth.signup.passwordPlaceholder')}
          autoComplete="new-password"
          minLength={8}
          required
          disabled={isLoading}
          onChange={(value) => {
            clearError();
            setPassword(value);
          }}
        />

        <TextField
          label={t('auth.signup.nicknameLabel')}
          name="nickname"
          value={nickname}
          placeholder={t('auth.signup.nicknamePlaceholder')}
          autoComplete="nickname"
          minLength={2}
          maxLength={24}
          required
          disabled={isLoading}
          onChange={(value) => {
            clearError();
            setNickname(value);
          }}
        />

        <TextAreaField
          label={t('auth.signup.bioLabel')}
          name="bio"
          value={bio}
          placeholder={t('auth.signup.bioPlaceholder')}
          maxLength={140}
          disabled={isLoading}
          onChange={(value) => {
            clearError();
            setBio(value);
          }}
        />

        <TextField
          label={t('auth.signup.interestsLabel')}
          name="interests"
          value={interests}
          placeholder={t('auth.signup.interestsPlaceholder')}
          maxLength={200}
          disabled={isLoading}
          onChange={(value) => {
            clearError();
            setInterests(value);
          }}
        />

        <button
          type="submit"
          disabled={isLoading}
          className="w-full rounded-xl bg-gradient-to-r from-[#a855f7] to-[#ec4899] px-4 py-3 font-medium text-white shadow-[0_0_20px_rgba(168,85,247,0.45)] transition-all hover:shadow-[0_0_30px_rgba(168,85,247,0.65)] disabled:cursor-not-allowed disabled:opacity-65"
        >
          {isLoading ? t('auth.signup.submitting') : t('auth.signup.submit')}
        </button>
      </form>
    </AuthShell>
  );
}
