import { useState, useEffect, useRef } from 'react';
import { ArrowLeft } from 'lucide-react';
import { FloatingElements } from './ScrapbookDecorations';

interface LoginPageProps {
  onLogin: () => void;
  onSignupClick: () => void;
  onPasswordResetClick: () => void;
  onBack: () => void;
}

export function LoginPage({ onLogin, onSignupClick, onPasswordResetClick, onBack }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const emailInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setTimeout(() => emailInputRef.current?.focus(), 100);
  }, []);

  const validateForm = () => {
    const newErrors: { email?: string; password?: string } = {};

    if (!email) {
      newErrors.email = '이메일을 입력해주세요';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = '올바른 이메일 형식이 아닙니다';
    }

    if (!password) {
      newErrors.password = '비밀번호를 입력해주세요';
    } else if (password.length < 6) {
      newErrors.password = '비밀번호는 최소 6자 이상이어야 합니다';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onLogin();
      setEmail('');
      setPassword('');
      setErrors({});
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFF8E7] via-[#FFFBF5] to-[#F0E5FF] relative">
      <FloatingElements />

      <div className="container mx-auto px-4 py-12 relative z-10">
        {/* Back button */}
        <button
          onClick={onBack}
          className="mb-8 flex items-center gap-2 text-gray-700 hover:text-pink-500 transition-colors font-korean-body"
        >
          <ArrowLeft className="w-5 h-5" />
          돌아가기
        </button>

        <div className="max-w-md mx-auto">
          {/* Title with decorative elements */}
          <div className="text-center mb-8 relative">
            <span className="absolute -top-4 left-1/4 text-3xl animate-pulse">✨</span>
            <span className="absolute -top-4 right-1/4 text-3xl animate-pulse" style={{ animationDelay: '0.5s' }}>💕</span>
            <h1 className="text-4xl md:text-5xl text-gray-900 font-english-bold tracking-tight mb-3">
              <span className="text-[#FF69B4]">Welcome Back!</span>
            </h1>
            <p className="text-gray-600 font-korean-body text-lg">
              Marry Go Round에 오신 것을 환영합니다
            </p>
            {/* Decorative underline */}
            <svg className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3/4 h-4" viewBox="0 0 400 20" preserveAspectRatio="none">
              <path d="M5 12 Q100 8, 200 12 T395 12" stroke="#FFD93D" strokeWidth="5" fill="none" strokeLinecap="round"/>
            </svg>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Input Card */}
            <div
              className="relative rounded-2xl p-6 shadow-xl border-4 transform -rotate-1 hover:rotate-0 transition-transform"
              style={{
                backgroundColor: '#FFB3D9',
                borderColor: '#FF69B4',
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' /%3E%3CfeColorMatrix values='0 0 0 0 0.9 0 0 0 0 0.9 0 0 0 0 0.9 0 0 0 0.03 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
                backgroundBlendMode: 'multiply',
              }}
            >
              <div className="absolute -top-1 -right-1 w-8 h-8 bg-white/30 transform rotate-45 origin-bottom-left"></div>
              <label className="block text-gray-900 mb-3 font-korean-heading text-lg">📧 이메일</label>
              <div className="relative">
                <input
                  ref={emailInputRef}
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setErrors({ ...errors, email: undefined });
                  }}
                  className={`w-full px-4 py-3 border-3 rounded-2xl focus:outline-none focus:ring-2 transition-all font-korean-body shadow-md bg-white ${
                    errors.email
                      ? 'border-red-300 focus:ring-red-200'
                      : 'border-white focus:ring-pink-200 focus:border-pink-400'
                  }`}
                  placeholder="email@example.com"
                />
              </div>
              {errors.email && (
                <p className="mt-2 font-korean-body text-sm text-red-700 bg-white/70 px-3 py-1 rounded-xl">{errors.email}</p>
              )}
            </div>

            {/* Password Input Card */}
            <div
              className="relative rounded-2xl p-6 shadow-xl border-4 transform rotate-1 hover:rotate-0 transition-transform"
              style={{
                backgroundColor: '#A8E6FF',
                borderColor: '#6EC1E4',
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' /%3E%3CfeColorMatrix values='0 0 0 0 0.9 0 0 0 0 0.9 0 0 0 0 0.9 0 0 0 0.03 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
                backgroundBlendMode: 'multiply',
              }}
            >
              <div className="absolute -top-1 -right-1 w-8 h-8 bg-white/30 transform rotate-45 origin-bottom-left"></div>
              <label className="block text-gray-900 mb-3 font-korean-heading text-lg">🔒 비밀번호</label>
              <div className="relative">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setErrors({ ...errors, password: undefined });
                  }}
                  className={`w-full px-4 py-3 border-3 rounded-2xl focus:outline-none focus:ring-2 transition-all font-korean-body shadow-md bg-white ${
                    errors.password
                      ? 'border-red-300 focus:ring-red-200'
                      : 'border-white focus:ring-pink-200 focus:border-pink-400'
                  }`}
                  placeholder="비밀번호를 입력하세요"
                />
              </div>
              {errors.password && (
                <p className="mt-2 font-korean-body text-sm text-red-700 bg-white/70 px-3 py-1 rounded-xl">{errors.password}</p>
              )}
            </div>

            {/* Forgot Password Link */}
            <div className="text-center">
              <button
                type="button"
                onClick={onPasswordResetClick}
                className="font-korean-body text-sm text-gray-700 hover:text-pink-600 transition-colors inline-flex items-center gap-1"
              >
                <span>🔑</span> 비밀번호를 잊으셨나요?
              </button>
            </div>

            {/* Login Button */}
            <div className="relative">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 text-2xl opacity-60 animate-pulse">👇</div>
              <button
                type="submit"
                className="relative w-full py-4 bg-gradient-to-r from-[#FFB3D9] to-[#D9B3FF] text-white rounded-2xl hover:scale-105 hover:rotate-1 transition-all transform shadow-xl hover:shadow-2xl border-4 border-white font-korean-heading text-lg overflow-visible"
              >
                <span className="absolute -top-2 -right-2 text-2xl">✨</span>
                로그인
              </button>
            </div>
          </form>

          {/* Signup Link */}
          <div
            className="mt-8 p-6 rounded-2xl border-4 shadow-lg transform -rotate-1 hover:rotate-0 transition-transform text-center"
            style={{
              backgroundColor: '#FFE97F',
              borderColor: '#FFD93D',
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' /%3E%3CfeColorMatrix values='0 0 0 0 0.9 0 0 0 0 0.9 0 0 0 0 0.9 0 0 0 0.03 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
              backgroundBlendMode: 'multiply',
            }}
          >
            <div className="absolute -top-1 -right-1 w-8 h-8 bg-white/30 transform rotate-45 origin-bottom-left"></div>
            <p className="font-korean-body text-gray-800 mb-3">
              아직 회원이 아니신가요? 💫
            </p>
            <button
              type="button"
              onClick={onSignupClick}
              className="px-6 py-2 bg-gradient-to-r from-[#D9B3FF] to-[#B388EB] text-white rounded-xl hover:scale-105 transition-all border-3 border-white shadow-md font-korean-heading"
            >
              회원가입하기
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
