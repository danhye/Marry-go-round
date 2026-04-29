import { Check, FileText } from 'lucide-react';

interface Candidate {
  id: number;
  name: string;
  age: number;
  mbti: string;
  bio: string;
  memo: string;
}

interface ProfileCardProps {
  candidate: Candidate;
  isSelected: boolean;
  isDisabled: boolean;
  onClick: () => void;
}

export function ProfileCard({
  candidate,
  isSelected,
  isDisabled,
  onClick,
}: ProfileCardProps) {
  const cardColors = ['#FFB3D9', '#A8E6FF', '#D9B3FF', '#FFE97F'];
  const darkColors = ['#FF69B4', '#6EC1E4', '#B388EB', '#FFD93D'];
  const colorIndex = candidate.id % 4;

  return (
    <button
      onClick={onClick}
      disabled={isDisabled && !isSelected}
      className={`relative w-full rounded-3xl p-6 border-4 border-white shadow-lg transition-all transform ${
        isSelected
          ? 'scale-105 rotate-1 shadow-2xl'
          : isDisabled
          ? 'opacity-50 cursor-not-allowed'
          : 'hover:scale-102 hover:-rotate-1 hover:shadow-xl cursor-pointer'
      }`}
      style={{
        background: isSelected
          ? `linear-gradient(135deg, ${cardColors[colorIndex]} 0%, ${darkColors[colorIndex]} 100%)`
          : 'white',
        transform: isSelected ? 'rotate(1deg) scale(1.05)' : 'rotate(0deg)',
      }}
    >
      {/* Selection Indicator */}
      {isSelected && (
        <div className="absolute -top-3 -right-3 w-12 h-12 bg-white border-4 border-pink-500 rounded-full flex items-center justify-center shadow-xl">
          <Check className="w-6 h-6 text-pink-500" />
        </div>
      )}

      {/* Tape decoration */}
      {isSelected && (
        <div className="absolute -top-2 left-1/4 w-16 h-6 bg-white/30 backdrop-blur-sm border-y border-white/50 transform -rotate-6" />
      )}

      {/* Profile Image */}
      <div className="flex justify-center mb-4">
        <div
          className="w-24 h-24 rounded-full flex items-center justify-center text-white font-korean-heading border-4 border-white shadow-lg"
          style={{
            background: `linear-gradient(135deg, ${cardColors[colorIndex]} 0%, ${darkColors[colorIndex]} 100%)`,
          }}
        >
          {candidate.name}
        </div>
      </div>

      {/* Basic Info */}
      <div className="text-center mb-4">
        <h3 className={`font-korean-heading mb-1 ${isSelected ? 'text-white' : 'text-gray-900'}`}>
          {candidate.name}
        </h3>
        <p className={`font-korean-body text-sm ${isSelected ? 'text-white/90' : 'text-gray-600'}`}>
          {candidate.age}세 • {candidate.mbti}
        </p>
      </div>

      {/* Bio */}
      <p className={`font-korean-body text-sm text-center mb-4 line-clamp-2 ${isSelected ? 'text-white/95' : 'text-gray-700'}`}>
        {candidate.bio}
      </p>

      {/* Memo */}
      <div
        className={`rounded-2xl p-3 border-2 ${
          isSelected
            ? 'bg-white/20 border-white/40 backdrop-blur-sm'
            : 'bg-purple-50 border-purple-200'
        }`}
      >
        <div className="flex items-start gap-2">
          <FileText className={`w-4 h-4 flex-shrink-0 mt-0.5 ${isSelected ? 'text-white' : 'text-purple-600'}`} />
          <div className="flex-1 min-w-0">
            <p className={`text-xs font-korean-body mb-1 ${isSelected ? 'text-white/90' : 'text-purple-600'}`}>
              내 메모
            </p>
            <p className={`text-sm font-korean-body line-clamp-2 ${isSelected ? 'text-white' : 'text-purple-900'}`}>
              {candidate.memo}
            </p>
          </div>
        </div>
      </div>
    </button>
  );
}
