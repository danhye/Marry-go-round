import * as Dialog from '@radix-ui/react-dialog';
import { Heart, AlertTriangle } from 'lucide-react';

interface VoteConfirmationModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  selectedCount: number;
  onConfirm: () => void;
}

export function VoteConfirmationModal({
  open,
  onOpenChange,
  selectedCount,
  onConfirm,
}: VoteConfirmationModalProps) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/50 backdrop-blur-sm animate-in fade-in z-[9999]" />
        <Dialog.Content className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-3xl shadow-2xl p-8 w-[90vw] max-w-md animate-in fade-in zoom-in border-4 border-white/50 transform rotate-1 z-[9999]"
          style={{
            background: 'linear-gradient(135deg, #FFFBF5 0%, #FEF7ED 100%)',
            backgroundImage: `
              linear-gradient(135deg, #FFFBF5 0%, #FEF7ED 100%),
              url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' /%3E%3CfeColorMatrix values='0 0 0 0 0.9 0 0 0 0 0.9 0 0 0 0 0.9 0 0 0 0.03 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")
            `,
            backgroundBlendMode: 'multiply',
          }}
        >
          {/* Decorative tape */}
          <div className="absolute -top-3 left-1/4 w-24 h-6 bg-white/30 backdrop-blur-sm border-y border-white/50 transform -rotate-6" />

          {/* Decorative sticker */}
          <div className="absolute -top-6 -right-6 w-20 h-20 bg-gradient-to-br from-pink-300 to-purple-300 rounded-full border-4 border-white shadow-xl flex items-center justify-center text-3xl transform rotate-12">
            💖
          </div>

          <div className="text-center">
            <div className="inline-flex p-4 bg-gradient-to-br from-pink-100 to-pink-200 rounded-full mb-4 border-4 border-white shadow-lg">
              <Heart className="w-8 h-8 text-pink-600" />
            </div>

            <Dialog.Title className="text-gray-900 mb-4 font-korean-display text-2xl">
              투표를 완료하시겠습니까?
            </Dialog.Title>

            <Dialog.Description className="text-gray-600 mb-6 font-korean-body">
              {selectedCount}명을 선택하셨습니다.
              <br />
              투표 완료 후에는 수정할 수 없습니다.
            </Dialog.Description>

            {/* Warning */}
            <div className="bg-yellow-50 border-3 border-yellow-200 rounded-2xl p-4 mb-6 shadow-md">
              <div className="flex items-start gap-2">
                <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                <p className="font-korean-body text-sm text-yellow-800 text-left">
                  투표 후 상호 매칭되면 1:1 채팅이 열립니다. 매칭되지 않으면
                  결과가 공개되지 않습니다.
                </p>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-3">
              <Dialog.Close asChild>
                <button className="flex-1 py-3 border-3 border-gray-200 text-gray-700 rounded-2xl hover:bg-gray-50 transition-all shadow-md font-korean-heading">
                  다시 확인
                </button>
              </Dialog.Close>
              <button
                onClick={onConfirm}
                className="flex-1 py-3 bg-gradient-to-r from-[#FFB3D9] to-[#D9B3FF] text-[#C2185B] rounded-2xl hover:scale-105 hover:rotate-1 transition-all shadow-lg hover:shadow-xl border-3 border-white font-korean-heading"
              >
                투표 완료
              </button>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
