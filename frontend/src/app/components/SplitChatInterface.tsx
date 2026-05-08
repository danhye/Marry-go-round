import { useState } from 'react';
import { Header } from './Header';
import { UserList } from './split-chat/UserList';
import { ChatWindow } from './split-chat/ChatWindow';

interface MatchedUser {
  id: number;
  name: string;
  age: number;
  image: string;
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
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAzibU0b9Gd_S0SwZ91c4whslhgzkjM4p2pPmUq-nXyWvz0cszPM3sSUup0KM4VkVBHldZ2tLcDCBs4765xkF7nW41MAlFD7nAsImyU-dfp2RJ1HX9PHwQnP676KdrHNSXAVafQXUFW6Rwi9vdPWhzSUzC8UKse-hgpWbjij3MGF85RyX6q9M5GbuHHMQC3bLZ8UevoxMT_iWl3VQm0FPjvUcamMiWmJndWr2GSPtJ3vVERhSTOZDPp29lRyuTNxYKBCWCvEAGYJ2s7',
    lastMessage: '주말에 시간 괜찮으시면 커피 한잔 어떠세요?',
    timestamp: '2분 전',
    unreadCount: 2,
  },
  {
    id: 2,
    name: '민주',
    age: 30,
    image:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80',
    lastMessage: '오늘 대화 정말 즐거웠어요.',
    timestamp: '1시간 전',
    unreadCount: 0,
  },
  {
    id: 3,
    name: '서연',
    age: 27,
    image:
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80',
    lastMessage: '다음에는 같이 전시 보러 가요.',
    timestamp: '3시간 전',
    unreadCount: 1,
  },
  {
    id: 4,
    name: '도윤',
    age: 29,
    image:
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80',
    lastMessage: '추천해주신 카페 저장해뒀어요.',
    timestamp: '어제',
    unreadCount: 0,
  },
];

export function SplitChatInterface({
  onHomeClick,
  onProfileClick,
  onSignupClick,
  onPasswordResetClick,
  isLoggedIn,
  onLoginToggle,
  notificationCount = 0,
  onNotificationNavigate,
}: SplitChatInterfaceProps) {
  const [selectedUserId, setSelectedUserId] = useState<number | null>(null);

  const selectedUser = mockMatchedUsers.find((user) => user.id === selectedUserId);

  const handleExitClick = () => {
    setSelectedUserId(null);
  };

  return (
    <div className="bg-background text-on-background font-body-md h-screen w-full overflow-hidden flex flex-col pt-20">
      <Header
        isLoggedIn={isLoggedIn}
        onLoginToggle={onLoginToggle}
        onChatClick={() => {}}
        onHomeClick={onHomeClick}
        onProfileClick={onProfileClick}
        onSignupClick={onSignupClick}
        onPasswordResetClick={onPasswordResetClick}
        notificationCount={notificationCount}
        activeTab="chat"
        onNotificationNavigate={onNotificationNavigate}
      />

      <main className="flex-grow flex flex-col md:flex-row max-w-7xl mx-auto w-full overflow-hidden px-4 md:px-0 gap-0 border border-zinc-200 md:border-t-0 md:border-b-0 md:my-0 shadow-sm md:shadow-none bg-surface-container-lowest">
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
  );
}
