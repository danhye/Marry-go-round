import { Search } from 'lucide-react';

interface MatchedUser {
  id: number;
  name: string;
  age: number;
  lastMessage: string;
  timestamp: string;
  unreadCount: number;
}

interface UserListProps {
  users: MatchedUser[];
  selectedUserId: number | null;
  onSelectUser: (userId: number) => void;
}

export function UserList({ users, selectedUserId, onSelectUser }: UserListProps) {
  return (
    <div className="flex flex-col h-full bg-transparent">
      {/* Header */}
      <div className="p-6">
        <h2 className="font-korean-display text-2xl text-gray-900 mb-4 relative inline-block">
          매칭된 대화 💕
          <svg className="absolute -bottom-1 left-0 w-full h-2" viewBox="0 0 100 10" preserveAspectRatio="none">
            <path d="M5 5 Q50 2, 95 5" stroke="#FF69B4" strokeWidth="2" fill="none" strokeLinecap="round"/>
          </svg>
        </h2>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="검색"
            className="w-full pl-10 pr-4 py-3 bg-white border-3 border-gray-200 rounded-2xl focus:outline-none focus:border-pink-300 font-korean-body shadow-md"
          />
        </div>
      </div>

      {/* User List */}
      <div className="flex-1 overflow-y-auto px-3">
        {users.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center p-8">
            <div className="text-6xl mb-4">💌</div>
            <p className="font-korean-heading text-gray-600 mb-2">아직 매칭된 대화가 없습니다</p>
            <p className="font-korean-body text-gray-500 text-sm">
              투표에서 서로 선택하면 채팅이 활성화됩니다
            </p>
          </div>
        ) : (
          <div className="space-y-3 pb-3">
            {users.map((user, index) => (
              <button
                key={user.id}
                onClick={() => onSelectUser(user.id)}
                className={`relative w-full p-4 rounded-2xl transition-all transform hover:scale-102 hover:-rotate-1 shadow-lg border-3 border-white ${
                  selectedUserId === user.id
                    ? 'bg-gradient-to-br from-pink-100 to-purple-100'
                    : 'bg-white hover:shadow-xl'
                }`}
                style={{
                  transform: `rotate(${index % 2 === 0 ? '0.5deg' : '-0.5deg'})`,
                }}
              >
                {/* Tape decoration on selected */}
                {selectedUserId === user.id && (
                  <div className="absolute -top-2 left-1/4 w-16 h-6 bg-white/30 backdrop-blur-sm border-y border-white/50 transform -rotate-6" />
                )}

                <div className="flex items-center gap-3">
                  {/* Profile Image */}
                  <div className="relative flex-shrink-0">
                    <div
                      className="w-14 h-14 rounded-full flex items-center justify-center text-white font-korean-heading border-3 border-white shadow-md"
                      style={{
                        background: `linear-gradient(135deg, ${['#FFB3D9', '#A8E6FF', '#D9B3FF', '#FFE97F'][index % 4]} 0%, ${['#FF69B4', '#6EC1E4', '#B388EB', '#FFD93D'][index % 4]} 100%)`,
                      }}
                    >
                      {user.name}
                    </div>
                    {user.unreadCount > 0 && (
                      <div className="absolute -top-1 -right-1 w-6 h-6 bg-pink-500 rounded-full flex items-center justify-center text-white text-xs font-bold border-2 border-white shadow-md">
                        {user.unreadCount}
                      </div>
                    )}
                  </div>

                  {/* User Info */}
                  <div className="flex-1 text-left min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-korean-heading text-gray-900 truncate">{user.name}</h3>
                      <span className="font-korean-body text-gray-500 text-xs flex-shrink-0 ml-2">
                        {user.timestamp}
                      </span>
                    </div>
                    <p
                      className={`font-korean-body text-sm truncate ${
                        user.unreadCount > 0 ? 'text-gray-900 font-medium' : 'text-gray-600'
                      }`}
                    >
                      {user.lastMessage}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
