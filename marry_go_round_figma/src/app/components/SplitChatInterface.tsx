import { useState } from 'react';
import { Header } from './Header';
import { UserList } from './split-chat/UserList';
import { ChatWindow } from './split-chat/ChatWindow';
import { ExitChatModal } from './split-chat/ExitChatModal';
import { PaperCard, TapeStrip, BulletinPin } from './PaperTextures';

interface MatchedUser {
  id: number;
  name: string;
  age: number;
  lastMessage: string;
  timestamp: string;
  unreadCount: number;
}

interface SplitChatInterfaceProps {
  onExit: () => void;
  onHomeClick: () => void;
  onProfileClick: () => void;
  onSignupClick: () => void;
  onPasswordResetClick: () => void;
  isLoggedIn: boolean;
  onLoginToggle: () => void;
  notificationCount?: number;
  onNotificationNavigate?: (route: string) => void;
}

const mockMatchedUsers: MatchedUser[] = [
  {
    id: 1,
    name: '지은',
    age: 28,
    lastMessage: '주말에 시간 되시면 커피 한잔 어떠세요?',
    timestamp: '2분 전',
    unreadCount: 2,
  },
  {
    id: 2,
    name: '민준',
    age: 30,
    lastMessage: '오늘 대화 정말 즐거웠어요!',
    timestamp: '1시간 전',
    unreadCount: 0,
  },
  {
    id: 3,
    name: '서연',
    age: 27,
    lastMessage: '다음에 같이 전시회 가요',
    timestamp: '3시간 전',
    unreadCount: 1,
  },
];

export function SplitChatInterface({
  onExit,
  onHomeClick,
  onProfileClick,
  onSignupClick,
  onPasswordResetClick,
  isLoggedIn,
  onLoginToggle,
  notificationCount = 0,
  onNotificationNavigate
}: SplitChatInterfaceProps) {
  const [selectedUserId, setSelectedUserId] = useState<number | null>(null);
  const [showExitModal, setShowExitModal] = useState(false);

  const selectedUser = mockMatchedUsers.find((user) => user.id === selectedUserId);

  const handleExitClick = () => {
    setShowExitModal(true);
  };

  const handleExitConfirm = () => {
    setShowExitModal(false);
    onExit();
  };

  return (
    <>
      <div className="min-h-screen flex flex-col" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='200' height='200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' /%3E%3CfeColorMatrix values='0 0 0 0 0.85 0 0 0 0 0.75 0 0 0 0 0.6 0 0 0 1 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        backgroundColor: '#C4A57B',
      }}>
        {/* Header */}
        <Header
          isLoggedIn={isLoggedIn}
          onLoginToggle={onLoginToggle}
          onChatClick={() => {}} // Already on chat page
          onHomeClick={onHomeClick}
          onProfileClick={onProfileClick}
          onSignupClick={onSignupClick}
          onPasswordResetClick={onPasswordResetClick}
          notificationCount={notificationCount}
          activeTab="chat"
          onNotificationNavigate={onNotificationNavigate}
        />

        {/* Split Chat Layout - Scrapbook Style */}
        <div className="flex-1 flex items-center justify-center p-6 gap-6 overflow-auto">
          {/* Left Section - User List Card */}
          <div className="relative h-[calc(100vh-12rem)]">
            <PaperCard rotation={-1} shadow="heavy" texture="white" className="h-full w-80 rounded-3xl border-4 border-white/50 overflow-hidden">
              <TapeStrip type="washi" rotation={-5} className="-top-3 left-12 w-32 h-8" />
              <BulletinPin className="top-6 left-6" color="#DC2626" />
              <BulletinPin className="top-6 right-6" color="#2563EB" />

              <div className="h-full overflow-hidden">
                <UserList
                  users={mockMatchedUsers}
                  selectedUserId={selectedUserId}
                  onSelectUser={setSelectedUserId}
                />
              </div>
            </PaperCard>
          </div>

          {/* Right Section - Chat Window Card */}
          <div className="relative h-[calc(100vh-12rem)] flex-1 max-w-3xl">
            <PaperCard rotation={0.5} shadow="heavy" texture="white" className="h-full rounded-3xl border-4 border-white/50 overflow-hidden">
              <TapeStrip type="frosted" rotation={3} className="-top-3 right-16 w-40 h-8" />
              <BulletinPin className="top-6 left-8" color="#FFD93D" />
              <BulletinPin className="top-6 right-8" color="#FF69B4" />

              {/* Decorative stickers */}
              <div className="absolute -top-4 -left-4 w-16 h-16 bg-[#FFB3D9] rounded-full border-3 border-white shadow-lg flex items-center justify-center text-2xl transform rotate-12">
                💬
              </div>

              <div className="h-full overflow-hidden">
                <ChatWindow
                  selectedUser={selectedUser}
                  onExit={handleExitClick}
                />
              </div>
            </PaperCard>
          </div>
        </div>

        {/* Decorative floating elements */}
        <div className="fixed bottom-10 left-10 text-4xl opacity-20 pointer-events-none transform rotate-12">💕</div>
        <div className="fixed top-32 right-20 text-3xl opacity-15 pointer-events-none transform -rotate-12">✨</div>
      </div>

      <ExitChatModal
        open={showExitModal}
        onOpenChange={setShowExitModal}
        onConfirm={handleExitConfirm}
      />
    </>
  );
}
