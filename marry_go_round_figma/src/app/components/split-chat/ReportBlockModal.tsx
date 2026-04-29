import { useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { Flag, Ban, X } from 'lucide-react';

interface ReportBlockModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  userName: string;
}

const reportReasons = [
  { id: 'harassment', label: '괴롭힘 또는 협박' },
  { id: 'inappropriate', label: '부적절한 콘텐츠' },
  { id: 'spam', label: '스팸 또는 광고' },
  { id: 'fake', label: '사기 또는 가짜 프로필' },
  { id: 'other', label: '기타' },
];

type ActionType = 'report' | 'block' | null;

export function ReportBlockModal({ open, onOpenChange, userName }: ReportBlockModalProps) {
  const [action, setAction] = useState<ActionType>(null);
  const [selectedReason, setSelectedReason] = useState<string | null>(null);
  const [details, setDetails] = useState('');

  const handleClose = () => {
    setAction(null);
    setSelectedReason(null);
    setDetails('');
    onOpenChange(false);
  };

  const handleSubmit = () => {
    console.log('Action:', action, 'Reason:', selectedReason, 'Details:', details);
    handleClose();
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/50 backdrop-blur-sm animate-in fade-in z-[9999]" />
        <Dialog.Content className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-3xl shadow-2xl p-6 w-[90vw] max-w-md animate-in fade-in zoom-in z-[9999]">
          <Dialog.Close asChild>
            <button className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors">
              <X className="w-5 h-5" />
            </button>
          </Dialog.Close>

          {!action ? (
            // Main Menu
            <div>
              <Dialog.Title className="text-gray-900 mb-4">
                {userName}님에 대한 조치
              </Dialog.Title>

              <div className="space-y-3">
                <button
                  onClick={() => setAction('report')}
                  className="w-full p-4 flex items-center gap-3 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors text-left"
                >
                  <Flag className="w-5 h-5 text-red-500" />
                  <div>
                    <p className="text-gray-900">신고하기</p>
                    <p className="text-sm text-gray-500">부적절한 행동을 신고합니다</p>
                  </div>
                </button>

                <button
                  onClick={() => setAction('block')}
                  className="w-full p-4 flex items-center gap-3 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors text-left"
                >
                  <Ban className="w-5 h-5 text-gray-600" />
                  <div>
                    <p className="text-gray-900">차단하기</p>
                    <p className="text-sm text-gray-500">
                      더 이상 메시지를 주고받지 않습니다
                    </p>
                  </div>
                </button>
              </div>
            </div>
          ) : (
            // Report/Block Form
            <div>
              <button
                onClick={() => setAction(null)}
                className="mb-4 text-sm text-gray-600 hover:text-gray-900"
              >
                ← 뒤로
              </button>

              <Dialog.Title className="text-gray-900 mb-4">
                {action === 'report' ? '신고 사유' : '차단 사유'}
              </Dialog.Title>

              <div className="space-y-3 mb-4">
                {reportReasons.map((reason) => (
                  <button
                    key={reason.id}
                    onClick={() => setSelectedReason(reason.id)}
                    className={`w-full p-3 text-left border rounded-xl transition-all ${
                      selectedReason === reason.id
                        ? 'border-pink-500 bg-pink-50 text-pink-700'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    {reason.label}
                  </button>
                ))}
              </div>

              <div className="mb-6">
                <label className="block text-gray-700 mb-2 text-sm">
                  상세 내용 (선택)
                </label>
                <textarea
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="자세한 내용을 입력해주세요"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-200 resize-none"
                  rows={3}
                />
              </div>

              <div className="flex gap-3">
                <button
                  onClick={handleClose}
                  className="flex-1 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors"
                >
                  취소
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={!selectedReason}
                  className={`flex-1 py-3 rounded-xl transition-all ${
                    selectedReason
                      ? 'bg-red-500 text-white hover:bg-red-600'
                      : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  {action === 'report' ? '신고하기' : '차단하기'}
                </button>
              </div>
            </div>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
