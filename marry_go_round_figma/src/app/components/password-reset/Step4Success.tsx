import { CheckCircle2, ArrowRight } from 'lucide-react';

interface Step4SuccessProps {
  onLogin: () => void;
}

export function Step4Success({ onLogin }: Step4SuccessProps) {
  return (
    <div className="bg-white rounded-3xl shadow-xl p-8">
      <div className="text-center">
        {/* Success Icon */}
        <div className="relative inline-flex mb-6">
          <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-emerald-400 rounded-full blur-xl opacity-50 animate-pulse"></div>
          <div className="relative inline-flex p-4 bg-gradient-to-r from-green-100 to-emerald-100 rounded-full animate-in zoom-in duration-500">
            <CheckCircle2 className="w-16 h-16 text-green-600 animate-in zoom-in duration-700 delay-150" />
          </div>
        </div>

        {/* Title */}
        <h2 className="text-gray-900 mb-3 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-300">
          비밀번호가 변경되었습니다
        </h2>

        {/* Description */}
        <p className="text-gray-600 mb-8 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-500">
          새 비밀번호로 로그인해주세요
        </p>

        {/* Login Button */}
        <button
          onClick={onLogin}
          className="w-full py-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-xl hover:from-pink-600 hover:to-purple-600 transition-all transform hover:scale-[1.02] shadow-lg hover:shadow-xl flex items-center justify-center gap-2 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-700"
        >
          <span>로그인하기</span>
          <ArrowRight className="w-5 h-5" />
        </button>

        {/* Success Message */}
        <div className="mt-6 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-200 animate-in fade-in duration-500 delay-1000">
          <p className="text-sm text-gray-700">
            ✅ 보안을 위해 정기적으로 비밀번호를 변경하는 것을 권장합니다
          </p>
        </div>
      </div>
    </div>
  );
}
