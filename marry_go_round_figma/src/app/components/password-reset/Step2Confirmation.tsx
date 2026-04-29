import { MailCheck, ArrowRight } from 'lucide-react';

interface Step2ConfirmationProps {
  email: string;
  onNext: () => void;
  onBack: () => void;
}

export function Step2Confirmation({ email, onNext, onBack }: Step2ConfirmationProps) {
  return (
    <div className="bg-white rounded-3xl shadow-xl p-8">
      <div className="text-center mb-8">
        <div className="inline-flex p-4 bg-green-100 rounded-full mb-4">
          <MailCheck className="w-12 h-12 text-green-600" />
        </div>
        <h2 className="text-gray-900 mb-3">이메일을 확인해주세요</h2>
        <p className="text-gray-600 mb-2">
          입력하신 이메일로 재설정 링크를 보냈습니다
        </p>
        <p className="text-pink-600">{email}</p>
      </div>

      <div className="space-y-4 mb-6">
        <div className="p-4 bg-gray-50 rounded-xl">
          <p className="text-sm text-gray-700 mb-2">📧 이메일을 받지 못하셨나요?</p>
          <ul className="text-xs text-gray-600 space-y-1 ml-4">
            <li>• 스팸 메일함을 확인해주세요</li>
            <li>• 이메일 주소가 정확한지 확인해주세요</li>
            <li>• 몇 분 후 다시 시도해주세요</li>
          </ul>
        </div>
      </div>

      <div className="space-y-3">
        <button
          onClick={onNext}
          className="w-full py-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-xl hover:from-pink-600 hover:to-purple-600 transition-all transform hover:scale-[1.02] shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
        >
          <span>링크를 받았어요</span>
          <ArrowRight className="w-5 h-5" />
        </button>
        <button
          onClick={onBack}
          className="w-full py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors"
        >
          다시 보내기
        </button>
      </div>
    </div>
  );
}
