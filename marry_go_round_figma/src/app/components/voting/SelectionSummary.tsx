import { Heart } from 'lucide-react';

interface SelectionSummaryProps {
  selectedCount: number;
  maxSelections: number;
  onSubmit: () => void;
  onCancel: () => void;
  disabled: boolean;
}

export function SelectionSummary({
  selectedCount,
  maxSelections,
  onSubmit,
  onCancel,
  disabled,
}: SelectionSummaryProps) {
  return (
    <div className="max-w-4xl mx-auto flex items-center justify-between gap-6">
      {/* Selection Count */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 bg-pink-50 px-4 py-2 rounded-full">
          <Heart className="w-5 h-5 text-pink-500" />
          <span className="text-pink-700">
            {selectedCount} / {maxSelections} 선택됨
          </span>
        </div>
        {selectedCount === 0 && (
          <p className="text-gray-500 text-sm hidden md:block">
            최소 1명을 선택해주세요
          </p>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3">
        <button
          onClick={onCancel}
          className="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors"
        >
          취소
        </button>
        <button
          onClick={onSubmit}
          disabled={disabled}
          className={`px-8 py-3 rounded-xl transition-all ${
            disabled
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-gradient-to-r from-pink-500 to-purple-500 text-white hover:from-pink-600 hover:to-purple-600 shadow-lg hover:shadow-xl transform hover:scale-105'
          }`}
        >
          투표 완료
        </button>
      </div>
    </div>
  );
}
