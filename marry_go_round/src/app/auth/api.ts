import { i18n } from '../i18n';

export interface AuthProfile {
  id: string;
  userId: string;
  nickname: string;
  bio: string | null;
  interests: string | null;
  imageUrl: string | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface AuthUser {
  id: string;
  email: string;
  profile: AuthProfile | null;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface SignupInput extends LoginInput {
  nickname: string;
  bio?: string;
  interests?: string;
}

async function readError(response: Response, fallback: string) {
  try {
    const data = await response.clone().json();
    if (typeof data?.error === 'string') {
      return data.error;
    }
  } catch {
    // The old Next handlers redirect on success, so non-JSON responses are expected.
  }

  return fallback;
}

async function postForm(path: string, fields: Record<string, string | undefined>) {
  const body = new FormData();

  Object.entries(fields).forEach(([key, value]) => {
    body.set(key, value ?? '');
  });

  const response = await fetch(path, {
    method: 'POST',
    body,
    credentials: 'include',
  });

  if (!response.ok && !response.redirected) {
    throw new Error(await readError(response, i18n.t('errors.authFailed')));
  }
}

export async function getCurrentUser() {
  const response = await fetch('/api/auth/me', {
    credentials: 'include',
  });

  if (response.status === 401) {
    return null;
  }

  if (!response.ok) {
    throw new Error(await readError(response, i18n.t('errors.sessionLoad')));
  }

  return (await response.json()) as AuthUser;
}

export async function login(input: LoginInput) {
  await postForm('/api/auth/login', input);
  return getCurrentUser();
}

export async function signup(input: SignupInput) {
  await postForm('/api/auth/register', input);
  return getCurrentUser();
}

export async function logout() {
  await fetch('/api/auth/logout', {
    method: 'POST',
    credentials: 'include',
  });
}
