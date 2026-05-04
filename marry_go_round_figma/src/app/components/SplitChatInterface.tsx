import { useState } from 'react';
import { Header } from './Header';
import { UserList } from './split-chat/UserList';
import { ChatWindow } from './split-chat/ChatWindow';
import { ExitChatModal } from './split-chat/ExitChatModal';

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
    setSelectedUserId(null);
  };

  return (
    <>
      <div className="bg-background text-on-background font-body-md h-screen w-full overflow-hidden flex flex-col pt-20">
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

        {/* Main Content Area - Split Pane for Messages */}
        <main className="flex-grow flex flex-col md:flex-row max-w-7xl mx-auto w-full overflow-hidden pb-4 md:pb-8 pt-4 md:pt-8 px-4 md:px-0 gap-0 border border-zinc-200 md:border-t-0 md:border-b-0 md:my-0 shadow-sm md:shadow-none bg-surface-container-lowest">
          <UserList
            users={mockMatchedUsers}
            selectedUserId={selectedUserId}
            onSelectUser={setSelectedUserId}
          />

          <ChatWindow
            selectedUser={selectedUser}
            onExit={handleExitClick}
          />
        </main>
      </div>
    </>
  );
}
