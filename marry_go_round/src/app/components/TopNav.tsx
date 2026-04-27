import { Link, useNavigate } from 'react-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../auth';
import { CreateRoomDialog } from './CreateRoomDialog';

export function TopNav() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { user, status, isLoading, logout } = useAuth();
  const [isCreateRoomOpen, setIsCreateRoomOpen] = useState(false);
  const displayName = user?.profile?.nickname ?? user?.email ?? t('nav.guest');

  async function handleLogout() {
    await logout();
    navigate('/login');
  }

  function handleCreateRoom() {
    if (status !== 'authenticated') {
      navigate('/login');
      return;
    }

    setIsCreateRoomOpen(true);
  }

  return (
    <>
      <nav className="sticky top-0 z-50 border-b border-[rgba(168,85,247,0.2)] bg-[rgba(20,20,30,0.8)] backdrop-blur-xl">
        <div className="flex items-center justify-between px-6 lg:px-8 py-4">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#a855f7] to-[#ec4899] flex items-center justify-center shadow-[0_0_20px_rgba(168,85,247,0.5)]">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-[#a855f7] to-[#ec4899] bg-clip-text text-transparent">
              {t('app.brand')}
            </span>
          </Link>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4">
          {/* Create Room Button */}
          <button
            type="button"
            onClick={handleCreateRoom}
            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#a855f7] to-[#ec4899] text-white font-medium shadow-[0_0_20px_rgba(168,85,247,0.5)] hover:shadow-[0_0_30px_rgba(168,85,247,0.7)] transition-all flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            {t('nav.createRoom')}
          </button>

          {/* Notification Bell */}
          <button className="relative p-2.5 rounded-xl bg-[rgba(20,20,30,0.6)] border border-[rgba(168,85,247,0.2)] backdrop-blur-md hover:border-[rgba(168,85,247,0.4)] transition-all">
            <svg className="w-6 h-6 text-[#f0f0f5]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-[#ec4899] rounded-full shadow-[0_0_10px_rgba(236,72,153,0.8)]"></span>
          </button>

          {status === 'authenticated' ? (
            <div className="flex items-center gap-3">
              <div className="hidden sm:block text-right">
                <div className="text-sm font-medium text-[#f0f0f5]">{displayName}</div>
                <div className="text-xs text-[#9ca3af]">{t('nav.online')}</div>
              </div>
              <button className="relative group" type="button" aria-label={t('nav.userProfile')}>
                <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-[#a855f7] shadow-[0_0_15px_rgba(168,85,247,0.5)] transition-all group-hover:shadow-[0_0_25px_rgba(168,85,247,0.7)]">
                  <img
                    src={user.profile?.imageUrl ?? 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop'}
                    alt={t('nav.userProfile')}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-[#06b6d4] rounded-full border-2 border-[#0a0a0f] shadow-[0_0_8px_rgba(6,182,212,0.8)]"></span>
              </button>
              <button
                type="button"
                onClick={handleLogout}
                disabled={isLoading}
                className="hidden sm:inline-flex px-4 py-2 rounded-xl text-sm text-[#d1d5db] border border-[rgba(168,85,247,0.2)] bg-[rgba(20,20,30,0.6)] hover:border-[rgba(236,72,153,0.45)] hover:text-white transition-all disabled:cursor-not-allowed disabled:opacity-60"
              >
                {t('nav.logout')}
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                to="/login"
                className="px-4 py-2 rounded-xl text-sm text-[#d1d5db] border border-[rgba(168,85,247,0.2)] bg-[rgba(20,20,30,0.6)] hover:border-[rgba(168,85,247,0.4)] hover:text-white transition-all"
              >
                {t('nav.login')}
              </Link>
              <Link
                to="/signup"
                className="px-4 py-2 rounded-xl text-sm text-white bg-gradient-to-r from-[#a855f7] to-[#ec4899] shadow-[0_0_16px_rgba(168,85,247,0.35)] hover:shadow-[0_0_24px_rgba(168,85,247,0.55)] transition-all"
              >
                {t('nav.signup')}
              </Link>
            </div>
          )}
        </div>
        </div>
      </nav>
      <CreateRoomDialog isOpen={isCreateRoomOpen} onClose={() => setIsCreateRoomOpen(false)} />
    </>
  );
}
