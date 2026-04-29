import { useState } from 'react';
import { Header } from './components/Header';
import { FeaturedSessionCard } from './components/FeaturedSessionCard';
import { PreSessionInstructions } from './components/PreSessionInstructions';
import { ChatListPage } from './components/ChatListPage';
import { ChatInterface } from './components/ChatInterface';
import { ProfilePage } from './components/ProfilePage';
import { SignupFlow } from './components/SignupFlow';
import { SignupPage } from './components/SignupPage';
import { VideoWaitingRoom } from './components/VideoWaitingRoom';
import { VideoCallInterface } from './components/VideoCallInterface';
import { VotingInterface } from './components/VotingInterface';
import { PasswordResetFlow } from './components/PasswordResetFlow';
import { SplitChatInterface } from './components/SplitChatInterface';
import { FloatingElements } from './components/ScrapbookDecorations';
import { LandingPage } from './components/LandingPage';
import { LoginPage } from './components/LoginPage';

type View = 'home' | 'chatList' | 'chatDetail' | 'profile' | 'signup' | 'waitingRoom' | 'videoCall' | 'voting' | 'passwordReset' | 'splitChat' | 'login';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isJoined, setIsJoined] = useState(false);
  const [currentView, setCurrentView] = useState<View>('home');
  const [selectedChatId, setSelectedChatId] = useState<number | null>(null);

  const handleLoginToggle = () => {
    setIsLoggedIn(!isLoggedIn);
  };

  const handleJoin = () => {
    setIsJoined(true);
  };

  const handleCancel = () => {
    setIsJoined(false);
  };

  const handleManage = () => {
    console.log('Managing session...');
  };

  const handleSelectChat = (chatId: number) => {
    setSelectedChatId(chatId);
    setCurrentView('chatDetail');
  };

  const handleNotificationNavigate = (route: string) => {
    setCurrentView(route as View);
  };

  if (currentView === 'chatList') {
    return (
      <ChatListPage
        onSelectChat={handleSelectChat}
        onHomeClick={() => setCurrentView('home')}
        onChatClick={() => setCurrentView('splitChat')}
        onProfileClick={() => setCurrentView('profile')}
        onSignupClick={() => setCurrentView('signup')}
        onPasswordResetClick={() => setCurrentView('passwordReset')}
        isLoggedIn={isLoggedIn}
        onLoginToggle={handleLoginToggle}
        notificationCount={3}
        onNotificationNavigate={handleNotificationNavigate}
      />
    );
  }

  if (currentView === 'chatDetail') {
    return <ChatInterface onBack={() => setCurrentView('chatList')} />;
  }

  if (currentView === 'profile') {
    return (
      <ProfilePage
        onHomeClick={() => setCurrentView('home')}
        onChatClick={() => setCurrentView('splitChat')}
        onProfileClick={() => setCurrentView('profile')}
        onSignupClick={() => setCurrentView('signup')}
        onPasswordResetClick={() => setCurrentView('passwordReset')}
        isLoggedIn={isLoggedIn}
        onLoginToggle={handleLoginToggle}
        notificationCount={3}
        onNotificationNavigate={handleNotificationNavigate}
      />
    );
  }

  if (currentView === 'signup') {
    return (
      <SignupPage
        onComplete={() => {
          setIsLoggedIn(true);
          setCurrentView('home');
        }}
        onBack={() => setCurrentView('home')}
        onLogin={() => setCurrentView('login')}
      />
    );
  }

  if (currentView === 'waitingRoom') {
    return (
      <VideoWaitingRoom
        onClose={() => setCurrentView('home')}
        onEnter={() => setCurrentView('videoCall')}
      />
    );
  }

  if (currentView === 'videoCall') {
    return <VideoCallInterface onExit={() => setCurrentView('voting')} />;
  }

  if (currentView === 'voting') {
    return (
      <VotingInterface
        onSubmit={(selectedIds) => {
          console.log('Voted for:', selectedIds);
          setCurrentView('home');
        }}
        onCancel={() => setCurrentView('home')}
      />
    );
  }

  if (currentView === 'passwordReset') {
    return (
      <PasswordResetFlow
        onClose={() => setCurrentView('home')}
        onLogin={() => {
          setIsLoggedIn(true);
          setCurrentView('home');
        }}
      />
    );
  }

  if (currentView === 'splitChat') {
    return (
      <SplitChatInterface
        onExit={() => setCurrentView('home')}
        onHomeClick={() => setCurrentView('home')}
        onProfileClick={() => setCurrentView('profile')}
        onSignupClick={() => setCurrentView('signup')}
        onPasswordResetClick={() => setCurrentView('passwordReset')}
        isLoggedIn={isLoggedIn}
        onLoginToggle={handleLoginToggle}
        notificationCount={3}
        onNotificationNavigate={handleNotificationNavigate}
      />
    );
  }

  if (currentView === 'login') {
    return (
      <LoginPage
        onLogin={() => {
          setIsLoggedIn(true);
          setCurrentView('home');
        }}
        onSignupClick={() => setCurrentView('signup')}
        onPasswordResetClick={() => setCurrentView('passwordReset')}
        onBack={() => setCurrentView('home')}
      />
    );
  }

  // Show landing page for unauthenticated users
  if (!isLoggedIn) {
    return (
      <LandingPage
        onLogin={() => setCurrentView('login')}
        onSignupClick={() => setCurrentView('signup')}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFF8E7] via-[#FFFBF5] to-[#F0E5FF] relative">
      <FloatingElements />
      <Header
        isLoggedIn={isLoggedIn}
        onLoginToggle={handleLoginToggle}
        onChatClick={() => setCurrentView('splitChat')}
        onHomeClick={() => setCurrentView('home')}
        onProfileClick={() => setCurrentView('profile')}
        onSignupClick={() => setCurrentView('signup')}
        onPasswordResetClick={() => setCurrentView('passwordReset')}
        notificationCount={3}
        activeTab="home"
        onNotificationNavigate={handleNotificationNavigate}
      />

      <main className="container mx-auto px-4 py-12">
        <FeaturedSessionCard
          isRegistered={isJoined}
          onManage={handleCancel}
          onRegister={handleJoin}
        />

        <PreSessionInstructions />

        {/* Demo buttons */}
        <div className="relative flex flex-wrap justify-center gap-5 mt-12">
          {/* Decorative doodles */}
          <div className="absolute -top-8 left-1/4 text-2xl opacity-40 animate-pulse">→</div>
          <div className="absolute -bottom-8 right-1/4 text-2xl opacity-40 animate-pulse" style={{ animationDelay: '0.5s' }}>←</div>

          <button
            onClick={() => setCurrentView('signup')}
            className="relative px-7 py-4 bg-[#D9B3FF] text-[#6B21A8] border-4 border-[#B388EB] rounded-2xl hover:bg-[#B388EB] hover:text-white transition-all transform hover:scale-110 hover:rotate-2 shadow-xl font-korean-heading text-lg overflow-visible"
          >
            <span className="absolute -top-2 -right-2 text-2xl">✨</span>
            회원가입 (데모)
          </button>
          <button
            onClick={() => setCurrentView('waitingRoom')}
            className="relative px-7 py-4 bg-[#FFB3D9] text-[#C2185B] border-4 border-[#FF69B4] rounded-2xl hover:bg-[#FF69B4] hover:text-white transition-all transform hover:scale-110 hover:-rotate-2 shadow-xl font-korean-heading text-lg overflow-visible"
          >
            <span className="absolute -top-2 -right-2 text-2xl">💕</span>
            대기실 입장 (데모)
          </button>
          <button
            onClick={() => setCurrentView('voting')}
            className="relative px-7 py-4 bg-[#FFE97F] text-gray-800 border-4 border-[#FFD93D] rounded-2xl hover:bg-[#FFD93D] transition-all transform hover:scale-110 hover:rotate-1 shadow-xl font-korean-heading text-lg overflow-visible"
          >
            <span className="absolute -top-2 -right-2 text-2xl">⭐</span>
            투표하기 (데모)
          </button>
          <button
            onClick={() => setCurrentView('splitChat')}
            className="relative px-7 py-4 bg-[#A8E6FF] text-[#0277BD] border-4 border-[#6EC1E4] rounded-2xl hover:bg-[#6EC1E4] hover:text-white transition-all transform hover:scale-110 hover:-rotate-1 shadow-xl font-korean-heading text-lg overflow-visible"
          >
            <span className="absolute -top-2 -right-2 text-2xl">💬</span>
            매칭 채팅 (데모)
          </button>
        </div>
      </main>
    </div>
  );
}