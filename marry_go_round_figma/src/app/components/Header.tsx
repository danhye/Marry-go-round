import { Bell } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { LoginModal } from './LoginModal';
import { NotificationPanel } from './NotificationPanel';

interface HeaderProps {
  isLoggedIn: boolean;
  onLoginToggle: () => void;
  onChatClick: () => void;
  onHomeClick?: () => void;
  onProfileClick?: () => void;
  onSignupClick?: () => void;
  onPasswordResetClick?: () => void;
  notificationCount?: number;
  activeTab?: 'home' | 'chat' | 'profile';
  onNotificationNavigate?: (route: string) => void;
}

export function Header({ isLoggedIn, onLoginToggle, onChatClick, onHomeClick, onProfileClick, onSignupClick, onPasswordResetClick, notificationCount = 0, activeTab, onNotificationNavigate }: HeaderProps) {
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const notificationRef = useRef<HTMLDivElement>(null);

  const handleLoginClick = () => {
    if (isLoggedIn) {
      onLoginToggle(); // Logout
    } else {
      setShowLoginModal(true); // Show login modal
    }
  };

  const handleLogin = () => {
    onLoginToggle(); // Set logged in state
  };

  const handleSignupClick = () => {
    setShowLoginModal(false);
    onSignupClick?.();
  };

  const handlePasswordResetClick = () => {
    setShowLoginModal(false);
    onPasswordResetClick?.();
  };

  const handleNotificationNavigate = (route: string) => {
    if (onNotificationNavigate) {
      onNotificationNavigate(route);
    } else {
      // Fallback to default navigation handlers
      switch (route) {
        case 'splitChat':
          onChatClick();
          break;
        case 'profile':
          onProfileClick?.();
          break;
        case 'home':
          onHomeClick?.();
          break;
      }
    }
  };

  // Close notification panel when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
    };

    if (showNotifications) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showNotifications]);

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b-4 border-b-[#FF69B4] shadow-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <button
            onClick={onHomeClick}
            className="hover:opacity-80 transition-opacity relative group"
          >
            <h1 className="flex items-center gap-0.5 font-english-bold text-3xl tracking-wide">
              <span className="text-[#FF69B4] transform group-hover:rotate-6 transition-transform inline-block">M</span>
              <span className="text-[#9370DB] transform group-hover:-rotate-3 transition-transform inline-block">a</span>
              <span className="text-[#FF6B35] transform group-hover:rotate-2 transition-transform inline-block">r</span>
              <span className="text-[#FFD93D] transform group-hover:-rotate-6 transition-transform inline-block">r</span>
              <span className="text-[#6EC1E4] transform group-hover:rotate-4 transition-transform inline-block">y</span>
              <span className="mx-1">  </span>
              <span className="text-[#FF69B4] transform group-hover:-rotate-2 transition-transform inline-block">G</span>
              <span className="text-[#9370DB] transform group-hover:rotate-5 transition-transform inline-block">o</span>
              <span className="mx-1">  </span>
              <span className="text-[#FFD93D] transform group-hover:-rotate-4 transition-transform inline-block">R</span>
              <span className="text-[#6EC1E4] transform group-hover:rotate-3 transition-transform inline-block">o</span>
              <span className="text-[#FF6B35] transform group-hover:-rotate-5 transition-transform inline-block">u</span>
              <span className="text-[#B388EB] transform group-hover:rotate-2 transition-transform inline-block">n</span>
              <span className="text-[#FF69B4] transform group-hover:-rotate-3 transition-transform inline-block">d</span>
            </h1>
            {/* Decorative underline doodle */}
            <div className="absolute -bottom-1 left-0 w-full h-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <svg className="w-full h-full" viewBox="0 0 200 10" preserveAspectRatio="none">
                <path d="M0 5 Q50 2, 100 5 T200 5" stroke="#FF69B4" strokeWidth="3" fill="none" strokeLinecap="round"/>
              </svg>
            </div>
          </button>

          <nav className="hidden md:flex items-center gap-4">
            <button
              onClick={onHomeClick}
              className={`font-korean-heading px-4 py-2 rounded-2xl transition-all transform hover:scale-105 ${
                activeTab === 'home'
                  ? 'bg-[#FFB3D9] text-[#C2185B] border-3 border-[#FF69B4] shadow-md rotate-1'
                  : 'text-gray-700 hover:text-pink-500 hover:bg-pink-50'
              }`}
            >
              소개팅 참여
            </button>
            <button
              onClick={onChatClick}
              className={`font-korean-heading px-4 py-2 rounded-2xl transition-all transform hover:scale-105 ${
                activeTab === 'chat'
                  ? 'bg-[#A8E6FF] text-[#0277BD] border-3 border-[#6EC1E4] shadow-md -rotate-1'
                  : 'text-gray-700 hover:text-blue-500 hover:bg-blue-50'
              }`}
            >
              1:1 채팅
            </button>
            <button
              onClick={onProfileClick}
              className={`font-korean-heading px-4 py-2 rounded-2xl transition-all transform hover:scale-105 ${
                activeTab === 'profile'
                  ? 'bg-[#D9B3FF] text-[#6B21A8] border-3 border-[#B388EB] shadow-md rotate-2'
                  : 'text-gray-700 hover:text-purple-500 hover:bg-purple-50'
              }`}
            >
              마이페이지
            </button>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative" ref={notificationRef}>
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className={`relative p-2 rounded-full transition-all ${
                showNotifications
                  ? 'text-pink-500 bg-pink-50'
                  : 'text-gray-700 hover:text-pink-500 hover:bg-gray-50'
              }`}
            >
              <Bell className="w-5 h-5" />
              {notificationCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-pink-500 text-white rounded-full min-w-[20px] h-5 px-1.5 flex items-center justify-center text-xs font-medium shadow-sm">
                  {notificationCount}
                </span>
              )}
            </button>

            {showNotifications && (
              <NotificationPanel
                onClose={() => setShowNotifications(false)}
                onNavigate={handleNotificationNavigate}
              />
            )}
          </div>

          <button
            onClick={handleLoginClick}
            className="px-4 py-2 text-gray-700 hover:text-pink-500 transition-colors"
          >
            {isLoggedIn ? '로그아웃' : '로그인'}
          </button>
        </div>
      </div>

      <LoginModal
        open={showLoginModal}
        onOpenChange={setShowLoginModal}
        onLogin={handleLogin}
        onSignupClick={handleSignupClick}
        onPasswordResetClick={handlePasswordResetClick}
      />
    </header>
  );
}
