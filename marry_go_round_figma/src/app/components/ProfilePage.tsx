import { useState } from 'react';
import { Header } from './Header';
import { ProfileHeader } from './ProfileHeader';
import { PhotosTab } from './PhotosTab';
import { ProfileTab } from './ProfileTab';
import { PaperCard, TapeStrip, BulletinPin } from './PaperTextures';

interface ProfilePageProps {
  onHomeClick: () => void;
  onChatClick: () => void;
  onProfileClick: () => void;
  onSignupClick: () => void;
  onPasswordResetClick?: () => void;
  isLoggedIn: boolean;
  onLoginToggle: () => void;
  notificationCount?: number;
  onNotificationNavigate?: (route: string) => void;
}

export function ProfilePage({
  onHomeClick,
  onChatClick,
  onProfileClick,
  onSignupClick,
  onPasswordResetClick,
  isLoggedIn,
  onLoginToggle,
  notificationCount = 0,
  onNotificationNavigate
}: ProfilePageProps) {
  const [activeTab, setActiveTab] = useState<'profile' | 'photos'>('profile');

  return (
    <div className="min-h-screen" style={{
      backgroundImage: `url("data:image/svg+xml,%3Csvg width='200' height='200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' /%3E%3CfeColorMatrix values='0 0 0 0 0.85 0 0 0 0 0.75 0 0 0 0 0.6 0 0 0 1 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
      backgroundColor: '#C4A57B',
    }}>
      <Header
        isLoggedIn={isLoggedIn}
        onLoginToggle={onLoginToggle}
        onChatClick={onChatClick}
        onHomeClick={onHomeClick}
        onProfileClick={onProfileClick}
        onSignupClick={onSignupClick}
        onPasswordResetClick={onPasswordResetClick}
        notificationCount={notificationCount}
        activeTab="profile"
        onNotificationNavigate={onNotificationNavigate}
      />

      <div className="container mx-auto max-w-7xl px-4 py-8">
        <div className="flex gap-8">
          {/* Left Sidebar - Profile Info Card */}
          <div className="w-96 flex-shrink-0 relative">
            <PaperCard rotation={-1.5} shadow="heavy" texture="white" className="rounded-3xl border-4 border-white/50 p-6">
              <TapeStrip type="washi" rotation={-5} className="-top-3 left-12 w-32 h-8" />
              <BulletinPin className="top-6 right-6" color="#FF69B4" />

              <ProfileHeader />
            </PaperCard>
          </div>

          {/* Right Content Area Card */}
          <div className="flex-1 relative">
            <PaperCard rotation={0.5} shadow="heavy" texture="white" className="rounded-3xl border-4 border-white/50 overflow-hidden">
              <TapeStrip type="frosted" rotation={3} className="-top-3 right-16 w-40 h-8" />
              <BulletinPin className="top-6 left-8" color="#6EC1E4" />

              {/* Tabs */}
              <div className="px-8 pt-8 pb-4">
                <div className="flex gap-4">
                  <button
                    onClick={() => setActiveTab('profile')}
                    className={`px-6 py-3 rounded-2xl font-korean-heading transition-all transform hover:scale-105 border-3 border-white shadow-md ${
                      activeTab === 'profile'
                        ? 'bg-[#FFB3D9] text-[#C2185B] rotate-1'
                        : 'bg-white text-gray-600 hover:bg-pink-50'
                    }`}
                  >
                    프로필 정보
                  </button>
                  <button
                    onClick={() => setActiveTab('photos')}
                    className={`px-6 py-3 rounded-2xl font-korean-heading transition-all transform hover:scale-105 border-3 border-white shadow-md ${
                      activeTab === 'photos'
                        ? 'bg-[#A8E6FF] text-[#0277BD] -rotate-1'
                        : 'bg-white text-gray-600 hover:bg-blue-50'
                    }`}
                  >
                    사진
                  </button>
                </div>
              </div>

              {/* Tab Content */}
              <div className="p-8">
                {activeTab === 'profile' && <ProfileTab />}
                {activeTab === 'photos' && <PhotosTab />}
              </div>
            </PaperCard>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="fixed bottom-10 right-10 text-5xl opacity-15 pointer-events-none transform rotate-12">💖</div>
        <div className="fixed top-32 left-20 text-4xl opacity-10 pointer-events-none transform -rotate-12">⭐</div>
      </div>
    </div>
  );
}
