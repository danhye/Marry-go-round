import { useState } from 'react';
import { ArrowLeft, Check } from 'lucide-react';
import { FloatingElements } from './ScrapbookDecorations';

interface SignupPageProps {
  onComplete: () => void;
  onBack: () => void;
  onLogin: () => void;
}

export function SignupPage({ onComplete, onBack, onLogin }: SignupPageProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    email: '',
    verificationCode: '',
    password: '',
    fullName: '',
    nickname: '',
    dateOfBirth: '',
    gender: '',
    availableTime: '',
  });
  const [emailVerified, setEmailVerified] = useState(false);
  const [verificationSent, setVerificationSent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
    setErrors({ ...errors, [field]: '' });
  };

  const handleSendVerification = () => {
    if (!formData.email) {
      setErrors({ ...errors, email: '이메일을 입력해주세요' });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setErrors({ ...errors, email: '올바른 이메일 형식이 아닙니다' });
      return;
    }
    setVerificationSent(true);
    alert('인증 코드가 이메일로 전송되었습니다!');
  };

  const handleVerifyCode = () => {
    if (!formData.verificationCode) {
      setErrors({ ...errors, verificationCode: '인증 코드를 입력해주세요' });
      return;
    }
    setEmailVerified(true);
    alert('이메일 인증이 완료되었습니다!');
  };

  const validateStep1 = () => {
    const newErrors: Record<string, string> = {};

    if (!emailVerified) newErrors.email = '이메일 인증을 완료해주세요';
    if (!formData.password) newErrors.password = '비밀번호를 입력해주세요';
    if (formData.password.length < 6) newErrors.password = '비밀번호는 최소 6자 이상이어야 합니다';
    if (!formData.fullName) newErrors.fullName = '실명을 입력해주세요';
    if (!formData.nickname) newErrors.nickname = '닉네임을 입력해주세요';
    if (!formData.dateOfBirth) newErrors.dateOfBirth = '생년월일을 선택해주세요';
    if (!formData.gender) newErrors.gender = '성별을 선택해주세요';
    if (!formData.availableTime) newErrors.availableTime = '가능 시간을 선택해주세요';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (currentStep === 1 && validateStep1()) {
      setCurrentStep(2);
    } else if (currentStep === 2) {
      setCurrentStep(3);
    } else if (currentStep === 3) {
      alert('회원가입이 완료되었습니다! 🎉');
      onComplete();
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFF8E7] via-[#FFFBF5] to-[#F0E5FF] relative">
      <FloatingElements />

      <div className="container mx-auto px-4 py-12 max-w-3xl relative z-10">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-gray-700 hover:text-pink-500 transition-colors mb-6 font-korean-body"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>돌아가기</span>
          </button>

          {/* Step Indicator */}
          <div className="flex items-center justify-center gap-3 mb-10">
            {[1, 2, 3].map((step) => (
              <div key={step} className="flex items-center gap-3">
                <div className="flex flex-col items-center gap-2">
                  <div
                    className={`relative w-12 h-12 rounded-full flex items-center justify-center transition-all border-4 border-white shadow-lg ${
                      step === currentStep
                        ? 'bg-gradient-to-br from-[#FFB3D9] to-[#FF69B4] text-white scale-110'
                        : step < currentStep
                        ? 'bg-gradient-to-br from-[#D9B3FF] to-[#B388EB] text-white'
                        : 'bg-gray-200 text-gray-500'
                    }`}
                  >
                    {step < currentStep ? <Check className="w-6 h-6" /> : <span className="font-english-bold text-lg">{step}</span>}
                    {step === currentStep && (
                      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/60 to-transparent"></div>
                    )}
                  </div>
                  <span
                    className={`text-xs font-korean-heading ${
                      step === currentStep ? 'text-gray-900' : 'text-gray-600'
                    }`}
                  >
                    {step === 1 ? '기본정보' : step === 2 ? '신원인증' : '프로필'}
                  </span>
                </div>
                {step < 3 && (
                  <svg className="w-16 h-4" viewBox="0 0 60 10">
                    <path
                      d="M0 5 Q15 2, 30 5 T60 5"
                      stroke={step < currentStep ? '#D9B3FF' : '#E5E7EB'}
                      strokeWidth="3"
                      fill="none"
                      strokeLinecap="round"
                      strokeDasharray="5 3"
                    />
                  </svg>
                )}
              </div>
            ))}
          </div>

          <div className="text-center mb-8 relative">
            <span className="absolute -top-4 left-1/4 text-3xl animate-pulse">✨</span>
            <span className="absolute -top-4 right-1/4 text-3xl animate-pulse" style={{ animationDelay: '0.5s' }}>💕</span>
            <h1 className="text-4xl md:text-5xl text-gray-900 font-english-bold tracking-tight mb-3">
              <span className="text-[#FF69B4]">
                {currentStep === 1 ? 'Join Us!' : currentStep === 2 ? 'Verify Identity' : 'Add Photo'}
              </span>
            </h1>
            <p className="text-gray-600 font-korean-body text-lg">
              {currentStep === 1
                ? '새로운 만남을 시작해보세요'
                : currentStep === 2
                ? '본인 인증을 진행해주세요'
                : '프로필 사진을 등록해주세요'}
            </p>
            {/* Decorative underline */}
            <svg className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3/4 h-4" viewBox="0 0 400 20" preserveAspectRatio="none">
              <path d="M5 12 Q100 8, 200 12 T395 12" stroke="#FFD93D" strokeWidth="5" fill="none" strokeLinecap="round"/>
            </svg>
          </div>
        </div>

        {/* Step 1: Basic Information */}
        {currentStep === 1 && (
          <div className="space-y-6">
            {/* Account Information */}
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
              <h2 className="text-gray-900 font-korean-heading text-xl mb-5 flex items-center gap-2">
                📧 계정 정보
              </h2>

              <div className="space-y-4">
                {/* Email */}
                <div>
                  <label className="block text-gray-800 mb-2 font-korean-body text-sm">
                    이메일 <span className="text-red-600">*</span>
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      disabled={emailVerified}
                      className="flex-1 px-4 py-3 border-3 border-white rounded-2xl focus:outline-none focus:ring-2 focus:ring-pink-200 font-korean-body shadow-md bg-white disabled:bg-gray-100"
                      placeholder="your@email.com"
                    />
                    <button
                      type="button"
                      onClick={handleSendVerification}
                      disabled={emailVerified}
                      className="px-6 py-3 bg-white text-gray-800 rounded-2xl hover:scale-105 transition-all border-3 border-white shadow-md font-korean-heading disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
                    >
                      {emailVerified ? '✓ 인증완료' : '인증하기'}
                    </button>
                  </div>
                  {errors.email && (
                    <p className="mt-2 text-sm text-red-700 bg-white/70 px-3 py-1 rounded-xl font-korean-body">{errors.email}</p>
                  )}
                </div>

                {/* Verification Code */}
                {verificationSent && !emailVerified && (
                  <div>
                    <label className="block text-gray-800 mb-2 font-korean-body text-sm">
                      인증 코드 <span className="text-red-600">*</span>
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={formData.verificationCode}
                        onChange={(e) => handleChange('verificationCode', e.target.value)}
                        className="flex-1 px-4 py-3 border-3 border-white rounded-2xl focus:outline-none focus:ring-2 focus:ring-pink-200 font-korean-body shadow-md bg-white"
                        placeholder="인증 코드 입력"
                      />
                      <button
                        type="button"
                        onClick={handleVerifyCode}
                        className="px-6 py-3 bg-gradient-to-r from-[#D9B3FF] to-[#B388EB] text-white rounded-2xl hover:scale-105 transition-all border-3 border-white shadow-md font-korean-heading whitespace-nowrap"
                      >
                        확인
                      </button>
                    </div>
                    {errors.verificationCode && (
                      <p className="mt-2 text-sm text-red-700 bg-white/70 px-3 py-1 rounded-xl font-korean-body">{errors.verificationCode}</p>
                    )}
                  </div>
                )}

                {/* Password */}
                <div>
                  <label className="block text-gray-800 mb-2 font-korean-body text-sm">
                    비밀번호 <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="password"
                    value={formData.password}
                    onChange={(e) => handleChange('password', e.target.value)}
                    className="w-full px-4 py-3 border-3 border-white rounded-2xl focus:outline-none focus:ring-2 focus:ring-pink-200 font-korean-body shadow-md bg-white"
                    placeholder="최소 6자 이상"
                  />
                  {errors.password && (
                    <p className="mt-2 text-sm text-red-700 bg-white/70 px-3 py-1 rounded-xl font-korean-body">{errors.password}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Personal Information */}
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
              <h2 className="text-gray-900 font-korean-heading text-xl mb-5 flex items-center gap-2">
                👤 개인 정보
              </h2>

              <div className="space-y-4">
                {/* Full Name & Nickname */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-800 mb-2 font-korean-body text-sm">
                      실명 <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.fullName}
                      onChange={(e) => handleChange('fullName', e.target.value)}
                      className="w-full px-4 py-3 border-3 border-white rounded-2xl focus:outline-none focus:ring-2 focus:ring-pink-200 font-korean-body shadow-md bg-white"
                      placeholder="홍길동"
                    />
                    {errors.fullName && (
                      <p className="mt-2 text-sm text-red-700 bg-white/70 px-3 py-1 rounded-xl font-korean-body">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-gray-800 mb-2 font-korean-body text-sm">
                      닉네임 <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.nickname}
                      onChange={(e) => handleChange('nickname', e.target.value)}
                      className="w-full px-4 py-3 border-3 border-white rounded-2xl focus:outline-none focus:ring-2 focus:ring-pink-200 font-korean-body shadow-md bg-white"
                      placeholder="별명"
                    />
                    {errors.nickname && (
                      <p className="mt-2 text-sm text-red-700 bg-white/70 px-3 py-1 rounded-xl font-korean-body">{errors.nickname}</p>
                    )}
                  </div>
                </div>

                {/* Date of Birth */}
                <div>
                  <label className="block text-gray-800 mb-2 font-korean-body text-sm">
                    생년월일 <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="date"
                    value={formData.dateOfBirth}
                    onChange={(e) => handleChange('dateOfBirth', e.target.value)}
                    className="w-full px-4 py-3 border-3 border-white rounded-2xl focus:outline-none focus:ring-2 focus:ring-pink-200 font-korean-body shadow-md bg-white"
                  />
                  {errors.dateOfBirth && (
                    <p className="mt-2 text-sm text-red-700 bg-white/70 px-3 py-1 rounded-xl font-korean-body">{errors.dateOfBirth}</p>
                  )}
                </div>

                {/* Gender */}
                <div>
                  <label className="block text-gray-800 mb-2 font-korean-body text-sm">
                    성별 <span className="text-red-600">*</span>
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => handleChange('gender', 'male')}
                      className={`px-4 py-3 rounded-2xl border-3 transition-all font-korean-heading ${
                        formData.gender === 'male'
                          ? 'bg-gradient-to-r from-[#A8E6FF] to-[#6EC1E4] text-white border-white shadow-lg scale-105'
                          : 'bg-white text-gray-700 border-white hover:scale-105'
                      }`}
                    >
                      👨 남성
                    </button>
                    <button
                      type="button"
                      onClick={() => handleChange('gender', 'female')}
                      className={`px-4 py-3 rounded-2xl border-3 transition-all font-korean-heading ${
                        formData.gender === 'female'
                          ? 'bg-gradient-to-r from-[#FFB3D9] to-[#FF69B4] text-white border-white shadow-lg scale-105'
                          : 'bg-white text-gray-700 border-white hover:scale-105'
                      }`}
                    >
                      👩 여성
                    </button>
                  </div>
                  {errors.gender && (
                    <p className="mt-2 text-sm text-red-700 bg-white/70 px-3 py-1 rounded-xl font-korean-body">{errors.gender}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Preferences */}
            <div
              className="relative rounded-2xl p-6 shadow-xl border-4 transform -rotate-1 hover:rotate-0 transition-transform"
              style={{
                backgroundColor: '#D9B3FF',
                borderColor: '#B388EB',
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' /%3E%3CfeColorMatrix values='0 0 0 0 0.9 0 0 0 0 0.9 0 0 0 0 0.9 0 0 0 0.03 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
                backgroundBlendMode: 'multiply',
              }}
            >
              <div className="absolute -top-1 -right-1 w-8 h-8 bg-white/30 transform rotate-45 origin-bottom-left"></div>
              <h2 className="text-gray-900 font-korean-heading text-xl mb-5 flex items-center gap-2">
                ⏰ 선호 정보
              </h2>

              <div>
                <label className="block text-gray-800 mb-2 font-korean-body text-sm">
                  가능 시간대 <span className="text-red-600">*</span>
                </label>
                <select
                  value={formData.availableTime}
                  onChange={(e) => handleChange('availableTime', e.target.value)}
                  className="w-full px-4 py-3 border-3 border-white rounded-2xl focus:outline-none focus:ring-2 focus:ring-pink-200 font-korean-body shadow-md bg-white"
                >
                  <option value="">시간대를 선택해주세요</option>
                  <option value="morning">오전 (9AM - 12PM)</option>
                  <option value="afternoon">오후 (12PM - 6PM)</option>
                  <option value="evening">저녁 (6PM - 9PM)</option>
                  <option value="night">밤 (9PM - 12AM)</option>
                  <option value="anytime">언제나 가능</option>
                </select>
                {errors.availableTime && (
                  <p className="mt-2 text-sm text-red-700 bg-white/70 px-3 py-1 rounded-xl font-korean-body">{errors.availableTime}</p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Identity Verification (Placeholder) */}
        {currentStep === 2 && (
          <div
            className="relative rounded-2xl p-8 shadow-xl border-4 text-center transform rotate-1"
            style={{
              backgroundColor: '#FFE97F',
              borderColor: '#FFD93D',
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' /%3E%3CfeColorMatrix values='0 0 0 0 0.9 0 0 0 0 0.9 0 0 0 0 0.9 0 0 0 0.03 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
              backgroundBlendMode: 'multiply',
            }}
          >
            <div className="absolute -top-1 -right-1 w-8 h-8 bg-white/30 transform rotate-45 origin-bottom-left"></div>
            <div className="max-w-md mx-auto">
              <div className="relative w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4 border-4 border-white shadow-lg">
                <span className="text-4xl">🔐</span>
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/60 to-transparent"></div>
              </div>
              <h3 className="text-2xl text-gray-900 mb-3 font-korean-heading">신원 인증</h3>
              <p className="text-gray-700 mb-6 font-korean-body">
                신분증과 재직 증명서를 업로드해주세요
              </p>
              <p className="text-sm text-gray-700 bg-white/70 p-4 rounded-xl font-korean-body">
                Step 2 준비중입니다
              </p>
            </div>
          </div>
        )}

        {/* Step 3: Profile Photo (Placeholder) */}
        {currentStep === 3 && (
          <div
            className="relative rounded-2xl p-8 shadow-xl border-4 text-center transform -rotate-1"
            style={{
              backgroundColor: '#B8F3CD',
              borderColor: '#7FE5A8',
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' /%3E%3CfeColorMatrix values='0 0 0 0 0.9 0 0 0 0 0.9 0 0 0 0 0.9 0 0 0 0.03 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
              backgroundBlendMode: 'multiply',
            }}
          >
            <div className="absolute -top-1 -right-1 w-8 h-8 bg-white/30 transform rotate-45 origin-bottom-left"></div>
            <div className="max-w-md mx-auto">
              <div className="relative w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4 border-4 border-white shadow-lg">
                <span className="text-4xl">📸</span>
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/60 to-transparent"></div>
              </div>
              <h3 className="text-2xl text-gray-900 mb-3 font-korean-heading">프로필 사진</h3>
              <p className="text-gray-700 mb-6 font-korean-body">
                프로필 사진을 업로드하여 가입을 완료하세요
              </p>
              <p className="text-sm text-gray-700 bg-white/70 p-4 rounded-xl font-korean-body">
                Step 3 준비중입니다
              </p>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex justify-between items-center mt-8">
          <button
            onClick={handlePrevious}
            disabled={currentStep === 1}
            className="px-6 py-3 text-gray-700 hover:text-pink-500 transition-colors disabled:opacity-30 disabled:cursor-not-allowed font-korean-heading"
          >
            ← 이전
          </button>

          <div className="relative">
            {currentStep === 1 && <div className="absolute -top-4 left-1/2 -translate-x-1/2 text-2xl opacity-60 animate-pulse">👇</div>}
            <button
              onClick={handleNext}
              className="relative px-8 py-3 bg-gradient-to-r from-[#FFB3D9] via-[#D9B3FF] to-[#A8E6FF] text-white rounded-2xl hover:scale-105 hover:rotate-1 transition-all shadow-xl border-4 border-white font-korean-heading overflow-visible"
            >
              {currentStep < 3 && <span className="absolute -top-2 -right-2 text-2xl">✨</span>}
              {currentStep === 3 ? '완료하기 🎉' : '다음 단계 →'}
            </button>
          </div>
        </div>

        {/* Login Link */}
        <div className="mt-8 text-center font-korean-body text-gray-600">
          이미 계정이 있으신가요?{' '}
          <button
            onClick={onLogin}
            className="text-pink-600 hover:text-pink-700 transition-colors font-korean-heading"
          >
            로그인
          </button>
        </div>
      </div>
    </div>
  );
}
