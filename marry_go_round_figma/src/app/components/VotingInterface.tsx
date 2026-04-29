import { useState } from 'react';
import { VotingTimer } from './voting/VotingTimer';
import { ProfileCard } from './voting/ProfileCard';
import { SelectionSummary } from './voting/SelectionSummary';
import { VoteConfirmationModal } from './voting/VoteConfirmationModal';
import { PaperCard, TapeStrip, BulletinPin } from './PaperTextures';

interface VotingInterfaceProps {
  onSubmit: (selectedIds: number[]) => void;
  onCancel: () => void;
}

interface Candidate {
  id: number;
  name: string;
  age: number;
  mbti: string;
  bio: string;
  memo: string;
}

const mockCandidates: Candidate[] = [
  {
    id: 1,
    name: '지은',
    age: 28,
    mbti: 'ENFP',
    bio: '음악과 전시회를 좋아하는 마케터입니다.',
    memo: '공통 관심사가 많았고 대화가 편안했어요',
  },
  {
    id: 2,
    name: '민준',
    age: 30,
    mbti: 'INFJ',
    bio: '독서와 영화를 즐기는 개발자입니다.',
    memo: '진지하고 깊이 있는 대화를 나눴어요',
  },
  {
    id: 3,
    name: '서연',
    age: 27,
    mbti: 'ESFP',
    bio: '여행과 카페 탐방을 좋아합니다.',
    memo: '밝은 에너지가 좋았고 재미있었어요',
  },
  {
    id: 4,
    name: '도윤',
    age: 31,
    mbti: 'ISTJ',
    bio: '운동과 요리에 관심이 많습니다.',
    memo: '차분하고 진솔한 대화가 인상적이었어요',
  },
];

export function VotingInterface({ onSubmit, onCancel }: VotingInterfaceProps) {
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const maxSelections = 2;
  const votingDuration = 5 * 60; // 5 minutes in seconds

  const handleCardClick = (id: number) => {
    if (selectedIds.includes(id)) {
      // Deselect
      setSelectedIds(selectedIds.filter((selectedId) => selectedId !== id));
    } else if (selectedIds.length < maxSelections) {
      // Select if under limit
      setSelectedIds([...selectedIds, id]);
    }
    // If at max, do nothing (card will show disabled state)
  };

  const handleSubmitClick = () => {
    if (selectedIds.length > 0) {
      setShowConfirmation(true);
    }
  };

  const handleConfirm = () => {
    onSubmit(selectedIds);
  };

  const isCardDisabled = (id: number) => {
    return selectedIds.length >= maxSelections && !selectedIds.includes(id);
  };

  return (
    <div className="min-h-screen" style={{
      backgroundImage: `url("data:image/svg+xml,%3Csvg width='200' height='200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' /%3E%3CfeColorMatrix values='0 0 0 0 0.85 0 0 0 0 0.75 0 0 0 0 0.6 0 0 0 1 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
      backgroundColor: '#C4A57B',
    }}>
      {/* Top Section */}
      <div className="sticky top-0 z-10 p-4">
        <PaperCard rotation={-0.5} shadow="heavy" texture="white" className="rounded-3xl border-4 border-white/50">
          <TapeStrip type="washi" rotation={-4} className="-top-3 left-20 w-40 h-8" />
          <BulletinPin className="top-6 left-6" color="#FF69B4" />
          <BulletinPin className="top-6 right-6" color="#6EC1E4" />

          <div className="px-6 py-4">
            <VotingTimer duration={votingDuration} />
            <p className="text-center text-gray-700 mt-2 font-korean-body">
              최대 {maxSelections}명까지 선택할 수 있습니다
            </p>
          </div>
        </PaperCard>
      </div>

      {/* Main Section */}
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8 text-center">
          <h2 className="text-gray-900 font-korean-display text-3xl mb-3 relative inline-block">
            매칭을 원하는 분을 선택해주세요 💕
            <svg className="absolute -bottom-1 left-0 w-full h-2" viewBox="0 0 100 10" preserveAspectRatio="none">
              <path d="M5 5 Q50 2, 95 5" stroke="#FF69B4" strokeWidth="2" fill="none" strokeLinecap="round"/>
            </svg>
          </h2>
          <p className="text-gray-600 font-korean-body">
            대화 중 작성한 메모를 참고하세요
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto mb-8">
          {mockCandidates.map((candidate) => (
            <ProfileCard
              key={candidate.id}
              candidate={candidate}
              isSelected={selectedIds.includes(candidate.id)}
              isDisabled={isCardDisabled(candidate.id)}
              onClick={() => handleCardClick(candidate.id)}
            />
          ))}
        </div>

        {/* Warning Message */}
        {selectedIds.length >= maxSelections && (
          <div className="max-w-6xl mx-auto mb-6 relative">
            <PaperCard rotation={1} shadow="medium" texture="white" className="rounded-2xl border-3 border-white/50 p-4">
              <p className="text-yellow-800 font-korean-body text-center">
                ⚠️ 최대 {maxSelections}명까지만 선택할 수 있습니다. 다른 분을
                선택하려면 기존 선택을 취소해주세요.
              </p>
            </PaperCard>
          </div>
        )}
      </div>

      {/* Bottom Section */}
      <div className="fixed bottom-0 left-0 right-0 p-4">
        <PaperCard rotation={0.5} shadow="heavy" texture="white" className="rounded-3xl border-4 border-white/50">
          <TapeStrip type="frosted" rotation={3} className="-top-3 right-20 w-40 h-8" />
          <BulletinPin className="top-6 left-8" color="#FFD93D" />
          <BulletinPin className="top-6 right-8" color="#B388EB" />

          {/* Decorative sticker */}
          <div className="absolute -top-6 -right-6 w-20 h-20 bg-gradient-to-br from-pink-300 to-purple-300 rounded-full border-4 border-white shadow-xl flex items-center justify-center text-3xl transform rotate-12">
            💖
          </div>

          <div className="px-6 py-4">
            <SelectionSummary
              selectedCount={selectedIds.length}
              maxSelections={maxSelections}
              onSubmit={handleSubmitClick}
              onCancel={onCancel}
              disabled={selectedIds.length === 0}
            />
          </div>
        </PaperCard>
      </div>

      {/* Confirmation Modal */}
      <VoteConfirmationModal
        open={showConfirmation}
        onOpenChange={setShowConfirmation}
        selectedCount={selectedIds.length}
        onConfirm={handleConfirm}
      />

      {/* Decorative elements */}
      <div className="fixed bottom-32 left-10 text-4xl opacity-20 pointer-events-none transform rotate-12">💌</div>
      <div className="fixed top-32 right-20 text-3xl opacity-15 pointer-events-none transform -rotate-12">✨</div>
    </div>
  );
}
