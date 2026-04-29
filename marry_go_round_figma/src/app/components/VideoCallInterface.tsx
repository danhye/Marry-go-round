import { useState, useEffect } from 'react';
import { User, Flag, X } from 'lucide-react';

interface VideoCallInterfaceProps {
  onExit: () => void;
}

export function VideoCallInterface({ onExit }: VideoCallInterfaceProps) {
  const [showProfilePanel, setShowProfilePanel] = useState(false);
  const [memo, setMemo] = useState('');
  const [timeRemaining, setTimeRemaining] = useState(5 * 60); // 5 minutes in seconds

  // Mock partner data
  const partnerProfile = {
    nickname: '지은',
    age: 28,
    gender: '여성',
    occupation: '마케터',
    interests: ['음악', '전시회', '카페'],
    bio: '음악과 전시회를 좋아하는 마케터입니다. 새로운 사람들과의 만남을 기대하고 있어요.',
  };

  // Timer countdown
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleReport = () => {
    if (confirm('이 사용자를 신고하시겠습니까?')) {
      alert('신고가 접수되었습니다.');
    }
  };

  return (
    <div className="fixed inset-0 bg-gray-900 flex transition-all duration-300">
      {/* Left Spacer */}
      <div className="w-20 flex-shrink-0"></div>

      {/* Profile Panel (pushes content) */}
      <div
        className={`bg-white border-r border-gray-200 flex-shrink-0 transition-all duration-300 overflow-hidden ${
          showProfilePanel ? 'w-40' : 'w-0'
        }`}
      >
        <div className="w-40 h-full flex flex-col">
          {/* Panel Header */}
          <div className="flex items-center justify-between p-3 border-b border-gray-200">
            <h2 className="text-sm text-gray-900 font-korean-heading">프로필</h2>
            <button
              onClick={() => setShowProfilePanel(false)}
              className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="w-4 h-4 text-gray-600" />
            </button>
          </div>

          {/* Profile Content */}
          <div className="flex-1 overflow-y-auto p-3">
            <div className="space-y-3">
              {/* Profile Image Placeholder */}
              <div className="w-16 h-16 bg-gradient-to-br from-pink-200 to-purple-200 rounded-full mx-auto flex items-center justify-center">
                <User className="w-8 h-8 text-white" />
              </div>

              {/* Basic Info */}
              <div className="text-center">
                <h3 className="text-sm text-gray-900 mb-1 font-korean-heading">
                  {partnerProfile.nickname}
                </h3>
                <p className="text-xs text-gray-600 font-korean-body">
                  {partnerProfile.age}세 · {partnerProfile.gender}
                </p>
              </div>

              {/* Details */}
              <div className="space-y-2">
                <div>
                  <label className="block text-xs text-gray-500 mb-0.5 font-korean-body">직업</label>
                  <p className="text-xs text-gray-900 font-korean-body">{partnerProfile.occupation}</p>
                </div>

                <div>
                  <label className="block text-xs text-gray-500 mb-0.5 font-korean-body">관심사</label>
                  <div className="flex flex-wrap gap-1">
                    {partnerProfile.interests.map((interest, index) => (
                      <span
                        key={index}
                        className="px-2 py-0.5 bg-purple-100 text-purple-700 rounded-full text-xs font-korean-body"
                      >
                        {interest}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-gray-500 mb-0.5 font-korean-body">소개</label>
                  <p className="text-xs text-gray-700 leading-relaxed font-korean-body">
                    {partnerProfile.bio}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Video Area */}
      <div className="flex-1 flex flex-col relative min-w-0">
        {/* Two equal-sized video feeds */}
        <div className="flex-1 flex flex-col gap-1 p-1">
          {/* Partner's Video */}
          <div className="flex-1 relative bg-gray-800 rounded-lg overflow-hidden">
            <div className="w-full h-full bg-gradient-to-br from-purple-900 to-pink-900 flex items-center justify-center">
              <div className="text-white text-center">
                <User className="w-24 h-24 mx-auto mb-4 opacity-50" />
                <p className="text-lg opacity-75 font-korean-body">상대방 비디오</p>
              </div>
            </div>

            {/* Overlay: Profile Button (Top Left) */}
            <button
              onClick={() => setShowProfilePanel(true)}
              className="absolute left-4 top-4 p-3 bg-black/50 hover:bg-black/70 rounded-full transition-colors backdrop-blur-sm"
              title="프로필 보기"
            >
              <User className="w-5 h-5 text-white" />
            </button>

            {/* Overlay: Report Button (Top Right) */}
            <button
              onClick={handleReport}
              className="absolute right-4 top-4 px-4 py-2 bg-red-500/80 hover:bg-red-600/90 text-white rounded-lg transition-colors backdrop-blur-sm flex items-center gap-2 font-korean-body text-sm"
            >
              <Flag className="w-4 h-4" />
              신고
            </button>

            {/* Overlay: Nickname (Bottom Left) */}
            <div className="absolute left-4 bottom-4 px-4 py-2 bg-black/50 backdrop-blur-sm rounded-lg">
              <p className="text-white font-korean-heading">{partnerProfile.nickname}</p>
            </div>
          </div>

          {/* Current User's Video */}
          <div className="flex-1 relative bg-gray-800 rounded-lg overflow-hidden">
            <div className="w-full h-full bg-gradient-to-br from-blue-900 to-teal-900 flex items-center justify-center">
              <div className="text-white text-center">
                <User className="w-24 h-24 mx-auto mb-4 opacity-50" />
                <p className="text-lg opacity-75 font-korean-body">내 비디오</p>
              </div>
            </div>

            {/* Overlay: Nickname (Bottom Left) */}
            <div className="absolute left-4 bottom-4 px-4 py-2 bg-black/50 backdrop-blur-sm rounded-lg">
              <p className="text-white font-korean-heading">나</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right: Utility Panel (reduced width) */}
      <div className="w-64 bg-white flex flex-col border-l border-gray-200 flex-shrink-0">
        {/* Timer */}
        <div className="p-4 border-b border-gray-200">
          <div className="text-center">
            <p className="text-xs text-gray-500 mb-2 font-korean-body">남은 시간</p>
            <p className={`text-3xl font-mono ${timeRemaining < 60 ? 'text-red-500' : 'text-gray-900'}`}>
              {formatTime(timeRemaining)}
            </p>
          </div>
        </div>

        {/* Memo/Notes Area */}
        <div className="flex-1 flex flex-col p-4 min-h-0">
          <label className="text-sm text-gray-700 mb-2 font-korean-heading">메모</label>
          <textarea
            value={memo}
            onChange={(e) => setMemo(e.target.value)}
            placeholder="대화 내용이나 기억하고 싶은 점을 메모하세요..."
            className="flex-1 p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-200 focus:border-transparent resize-none font-korean-body text-sm"
          />
          <p className="text-xs text-gray-400 mt-2 font-korean-body">
            통화 종료 후에도 저장됩니다
          </p>
        </div>
      </div>

      {/* Right Spacer */}
      <div className="w-20 flex-shrink-0"></div>
    </div>
  );
}
