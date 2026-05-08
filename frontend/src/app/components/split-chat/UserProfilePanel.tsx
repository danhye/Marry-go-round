interface MatchedUser {
  id: number;
  name: string;
  age: number;
  image: string;
  lastMessage: string;
  timestamp: string;
  unreadCount: number;
}

interface UserProfilePanelProps {
  user: MatchedUser;
  onReport: () => void;
}

export function UserProfilePanel({ user, onReport }: UserProfilePanelProps) {
  return (
    <div className="mt-4 p-4 bg-gray-50 rounded-xl border border-gray-200 animate-in slide-in-from-top duration-200">
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600">나이</p>
            <p className="text-gray-900">{user.age}세</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">MBTI</p>
            <p className="text-gray-900">ENFP</p>
          </div>
        </div>

        <div>
          <p className="text-sm text-gray-600 mb-1">자기소개</p>
          <p className="text-gray-800 text-sm leading-relaxed">
            음악과 전시회를 좋아하는 마케터입니다. 새로운 사람들과의 만남을 기대하고 있어요.
          </p>
        </div>

        <div>
          <p className="text-sm text-gray-600 mb-2">관심사</p>
          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-xs">
              음악
            </span>
            <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs">
              전시회
            </span>
            <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-xs">
              카페
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
