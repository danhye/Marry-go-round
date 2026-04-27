import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import * as authApi from './api';
import type { AuthUser, LoginInput, SignupInput } from './api';
import { i18n } from '../i18n';

type AuthStatus = 'checking' | 'authenticated' | 'guest';

interface AuthContextValue {
  user: AuthUser | null;
  status: AuthStatus;
  isLoading: boolean;
  error: string | null;
  clearError: () => void;
  login: (input: LoginInput) => Promise<AuthUser | null>;
  signup: (input: SignupInput) => Promise<AuthUser | null>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<AuthUser | null>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function getMessage(error: unknown, fallback: string) {
  return error instanceof Error ? error.message : fallback;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [status, setStatus] = useState<AuthStatus>('checking');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const refreshUser = useCallback(async () => {
    try {
      const currentUser = await authApi.getCurrentUser();
      setUser(currentUser);
      setStatus(currentUser ? 'authenticated' : 'guest');
      return currentUser;
    } catch (err) {
      setUser(null);
      setStatus('guest');
      setError(getMessage(err, i18n.t('errors.sessionLoad')));
      return null;
    }
  }, []);

  useEffect(() => {
    void refreshUser();
  }, [refreshUser]);

  const runAuthAction = useCallback(
    async (action: () => Promise<AuthUser | null>, fallback: string) => {
      setIsLoading(true);
      setError(null);

      try {
        const nextUser = await action();
        setUser(nextUser);
        setStatus(nextUser ? 'authenticated' : 'guest');
        return nextUser;
      } catch (err) {
        const message = getMessage(err, fallback);
        setUser(null);
        setStatus('guest');
        setError(message);
        throw new Error(message);
      } finally {
        setIsLoading(false);
      }
    },
    [],
  );

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      status,
      isLoading,
      error,
      clearError: () => setError(null),
      login: (input) => runAuthAction(() => authApi.login(input), i18n.t('errors.loginFailed')),
      signup: (input) => runAuthAction(() => authApi.signup(input), i18n.t('errors.signupFailed')),
      logout: async () => {
        setIsLoading(true);
        setError(null);

        try {
          await authApi.logout();
          setUser(null);
          setStatus('guest');
        } catch (err) {
          setError(getMessage(err, i18n.t('errors.logoutFailed')));
        } finally {
          setIsLoading(false);
        }
      },
      refreshUser,
    }),
    [error, isLoading, refreshUser, runAuthAction, status, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }

  return context;
}
