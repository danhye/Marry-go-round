import { useState } from 'react';
import { Mail, ArrowLeft } from 'lucide-react';

interface Step1EmailProps {
  onSubmit: (email: string) => void;
  onCancel: () => void;
}

export function Step1Email({ onSubmit, onCancel }: Step1EmailProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const validateEmail = (email: string) => {
    if (!email) {
      return '이메일을 입력해주세요';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return '올바른 이메일 형식이 아닙니다';
    }
    return '';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationError = validateEmail(email);
    if (validationError) {
      setError(validationError);
      return;
    }
    onSubmit(email);
  };

  return (
    <div className="bg-white rounded-3xl shadow-xl p-8">
      <button
        onClick={onCancel}
        className="mb-6 flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        <span>뒤로</span>
      </button>

      <div className="text-center mb-8">
        <div className="inline-flex p-3 bg-pink-100 rounded-full mb-4">
          <Mail className="w-8 h-8 text-pink-600" />
        </div>
        <h2 className="text-gray-900 mb-2">비밀번호 재설정</h2>
        <p className="text-gray-600">
          가입하신 이메일 주소를 입력해주세요
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-gray-700 mb-2 text-sm">이메일</label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError('');
              }}
              className={`w-full pl-11 pr-4 py-3 border rounded-xl focus:outline-none focus:ring-2 transition-all ${
                error
                  ? 'border-red-300 focus:ring-red-200'
                  : 'border-gray-300 focus:ring-pink-200 focus:border-pink-400'
              }`}
              placeholder="email@example.com"
            />
          </div>
          {error && <p className="mt-1.5 text-sm text-red-500">{error}</p>}
        </div>

        <button
          type="submit"
          className="w-full py-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-xl hover:from-pink-600 hover:to-purple-600 transition-all transform hover:scale-[1.02] shadow-lg hover:shadow-xl"
        >
          비밀번호 재설정 링크 보내기
        </button>
      </form>

      <div className="mt-6 p-4 bg-purple-50 border border-purple-200 rounded-xl">
        <p className="text-sm text-purple-800">
          💡 재설정 링크는 이메일로 전송되며, 24시간 동안 유효합니다.
        </p>
      </div>
    </div>
  );
}
