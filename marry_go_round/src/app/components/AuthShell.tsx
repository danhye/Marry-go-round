import { Link } from 'react-router';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

interface AuthShellProps {
  title: string;
  subtitle: string;
  switchLabel: string;
  switchTo: string;
  switchText: string;
  children: ReactNode;
}

export function AuthShell({
  title,
  subtitle,
  switchLabel,
  switchTo,
  switchText,
  children,
}: AuthShellProps) {
  const { t } = useTranslation();

  return (
    <div className="dark min-h-screen w-full bg-[#0a0a0f] text-[#f0f0f5]">
      <main className="min-h-screen grid lg:grid-cols-[1.05fr_0.95fr]">
        <section className="hidden lg:flex relative overflow-hidden border-r border-[rgba(168,85,247,0.2)] bg-[rgba(20,20,30,0.35)]">
          <img
            src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1400&h=1600&fit=crop"
            alt={t('auth.heroAlt')}
            className="absolute inset-0 h-full w-full object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(10,10,15,0.92),rgba(10,10,15,0.38))]" />
          <div className="relative z-10 flex h-full flex-col justify-between p-10">
            <Link to="/" className="flex items-center gap-3 w-fit">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#a855f7] to-[#ec4899] flex items-center justify-center shadow-[0_0_20px_rgba(168,85,247,0.5)]">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-[#a855f7] to-[#ec4899] bg-clip-text text-transparent">
                {t('app.brand')}
              </span>
            </Link>

            <div className="max-w-xl pb-8">
              <p className="text-sm uppercase tracking-[0.2em] text-[#06b6d4] mb-4">{t('auth.heroEyebrow')}</p>
              <h1 className="text-5xl font-bold leading-tight mb-4">{t('auth.heroTitle')}</h1>
              <p className="text-[#d1d5db] text-lg leading-8">
                {t('auth.heroBody')}
              </p>
            </div>
          </div>
        </section>

        <section className="flex min-h-screen items-center justify-center px-5 py-10 sm:px-8">
          <div className="w-full max-w-md">
            <Link to="/" className="lg:hidden mb-10 flex items-center gap-3 w-fit">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#a855f7] to-[#ec4899] flex items-center justify-center shadow-[0_0_20px_rgba(168,85,247,0.5)]">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-[#a855f7] to-[#ec4899] bg-clip-text text-transparent">
                {t('app.brand')}
              </span>
            </Link>

            <div className="mb-8">
              <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-[#a855f7] via-[#ec4899] to-[#06b6d4] bg-clip-text text-transparent">
                {title}
              </h1>
              <p className="text-[#9ca3af]">{subtitle}</p>
            </div>

            <div className="rounded-2xl border border-[rgba(168,85,247,0.22)] bg-[rgba(20,20,30,0.48)] p-6 shadow-[0_0_30px_rgba(168,85,247,0.12)] backdrop-blur-xl">
              {children}
            </div>

            <p className="mt-6 text-center text-sm text-[#9ca3af]">
              {switchLabel}{' '}
              <Link to={switchTo} className="font-medium text-[#c084fc] hover:text-[#ec4899] transition-colors">
                {switchText}
              </Link>
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
