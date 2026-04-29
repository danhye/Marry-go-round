import { MessageCircle, Heart, Video, CheckCircle, Bell, X } from 'lucide-react';
import { useState } from 'react';

type NotificationType = 'message' | 'match' | 'session' | 'voting' | 'account';

interface Notification {
  id: number;
  type: NotificationType;
  title: string;
  description: string;
  timestamp: string;
  isRead: boolean;
  actionRoute?: string;
}

interface NotificationPanelProps {
  onClose: () => void;
  onNavigate: (route: string) => void;
}

const mockNotifications: Notification[] = [
  {
    id: 1,
    type: 'message',
    title: '새로운 메시지',
    description: '지은님이 메시지를 보냈습니다',
    timestamp: '2분 전',
    isRead: false,
    actionRoute: 'splitChat',
  },
  {
    id: 2,
    type: 'match',
    title: '매칭 성공!',
    description: '민준님과 매칭되었습니다',
    timestamp: '1시간 전',
    isRead: false,
    actionRoute: 'splitChat',
  },
  {
    id: 3,
    type: 'session',
    title: '소개팅 세션 시작',
    description: '오늘 저녁 8시 소개팅 세션이 시작됩니다',
    timestamp: '3시간 전',
    isRead: true,
    actionRoute: 'waitingRoom',
  },
  {
    id: 4,
    type: 'voting',
    title: '투표 마감 임박',
    description: '투표 마감까지 1시간 남았습니다',
    timestamp: '5시간 전',
    isRead: true,
    actionRoute: 'voting',
  },
  {
    id: 5,
    type: 'account',
    title: '프로필 인증 완료',
    description: '회원님의 프로필이 성공적으로 인증되었습니다',
    timestamp: '어제',
    isRead: true,
    actionRoute: 'profile',
  },
];

export function NotificationPanel({ onClose, onNavigate }: NotificationPanelProps) {
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);

  const getIcon = (type: NotificationType) => {
    switch (type) {
      case 'message':
        return <MessageCircle className="w-5 h-5 text-pink-500" />;
      case 'match':
        return <Heart className="w-5 h-5 text-pink-500" />;
      case 'session':
        return <Video className="w-5 h-5 text-purple-500" />;
      case 'voting':
        return <CheckCircle className="w-5 h-5 text-purple-500" />;
      case 'account':
        return <Bell className="w-5 h-5 text-gray-500" />;
      default:
        return <Bell className="w-5 h-5 text-gray-500" />;
    }
  };

  const handleNotificationClick = (notification: Notification) => {
    // Mark as read
    setNotifications((prev) =>
      prev.map((n) =>
        n.id === notification.id ? { ...n, isRead: true } : n
      )
    );

    // Navigate to the relevant page
    if (notification.actionRoute) {
      onNavigate(notification.actionRoute);
    }

    onClose();
  };

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  return (
    <div className="absolute top-full right-0 mt-2 w-[360px] bg-white rounded-2xl shadow-xl border border-pink-100 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200 z-50">
      {/* Arrow pointer */}
      <div className="absolute -top-2 right-4 w-4 h-4 bg-white border-l border-t border-pink-100 rotate-45"></div>

      {/* Header */}
      <div className="p-4 border-b border-gray-100 bg-gradient-to-r from-pink-50/30 to-purple-50/30 flex items-center justify-between">
        <div>
          <h3 className="text-gray-900">알림</h3>
          {unreadCount > 0 && (
            <p className="text-sm text-gray-500 mt-1">
              읽지 않은 알림 {unreadCount}개
            </p>
          )}
        </div>
        <button
          onClick={onClose}
          className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Notification List */}
      <div className="max-h-[32rem] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent hover:scrollbar-thumb-gray-400">
        {notifications.length === 0 ? (
          <div className="p-8 text-center">
            <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-3">
              <Bell className="w-8 h-8 text-gray-400" />
            </div>
            <p className="text-gray-600 mb-1">새로운 알림이 없습니다</p>
            <p className="text-sm text-gray-400">
              중요한 소식이 있으면 알려드릴게요
            </p>
          </div>
        ) : (
          <div>
            {notifications.map((notification) => (
              <button
                key={notification.id}
                onClick={() => handleNotificationClick(notification)}
                className={`w-full p-4 flex items-start gap-3 hover:bg-gray-50 active:bg-gray-100 transition-all border-b border-gray-100 last:border-b-0 text-left ${
                  !notification.isRead ? 'bg-pink-50/80 hover:bg-pink-50' : ''
                }`}
              >
                {/* Icon */}
                <div
                  className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
                    !notification.isRead
                      ? 'bg-pink-100'
                      : 'bg-gray-100'
                  }`}
                >
                  {getIcon(notification.type)}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h4
                      className={`${
                        !notification.isRead
                          ? 'text-gray-900 font-medium'
                          : 'text-gray-700'
                      }`}
                    >
                      {notification.title}
                    </h4>
                    {!notification.isRead && (
                      <div className="w-2 h-2 bg-pink-500 rounded-full flex-shrink-0 mt-1.5"></div>
                    )}
                  </div>
                  <p className="text-sm text-gray-600 mb-1">
                    {notification.description}
                  </p>
                  <p className="text-xs text-gray-500">
                    {notification.timestamp}
                  </p>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
