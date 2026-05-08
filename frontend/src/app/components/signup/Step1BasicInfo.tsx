import { useState, useEffect } from 'react';
import { User, Mail, Lock, MapPin, Calendar, CheckCircle2 } from 'lucide-react';
import { sendVerificationCode, verifyCode } from '../../../api/mockAuth';

interface Step1Props {
  data: any;
  onUpdate: (data: any) => void;
  onNext: () => void;
  onCancel: () => void;
}

const regions = ['서울', '경기', '인천', '부산', '대구', '광주', '대전', '울산', '세종'];
const availabilityOptions = [
  { value: 'weekday', label: '평일' },
  { value: 'weekend', label: '주말' },
  { value: 'flexible', label: '언제든지' },
];

export function Step1BasicInfo({ data, onUpdate, onNext, onCancel }: Step1Props) {
  const [formData, setFormData] = useState({
    nickname: data.nickname || '',
    age: data.age || '',
    gender: data.gender || '',
    regions: data.regions || [],
    availability: data.availability || '',
    email: data.email || '',
    password: data.password || '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const [isEmailSending, setIsEmailSending] = useState(false);
  const [isEmailSent, setIsEmailSent] = useState(false);
  const [verificationCode, setVerificationCode] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [isEmailVerified, setIsEmailVerified] = useState(!!data.emailVerifyToken);
  const [timeLeft, setTimeLeft] = useState(300);

  useEffect(() => {
    let timer: any;
    if (isEmailSent && !isEmailVerified && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsEmailSent(false);
    }
    return () => clearInterval(timer);
  }, [isEmailSent, isEmailVerified, timeLeft]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const handleSendEmail = async () => {
    if (!formData.email) {
      setErrors({ ...errors, email: '이메일을 입력해주세요' });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setErrors({ ...errors, email: '올바른 이메일 형식이 아닙니다.' });
      return;
    }

    setIsEmailSending(true);
    setErrors({ ...errors, email: '' });
    try {
      await sendVerificationCode(formData.email);
      setIsEmailSent(true);
      setTimeLeft(300);
      setVerificationCode('');
    } catch (e) {
      setErrors({ ...errors, email: '인증번호 발송에 실패했습니다.' });
    } finally {
      setIsEmailSending(false);
    }
  };

  const handleVerifyCode = async () => {
    if (!verificationCode) {
      setErrors({ ...errors, code: '인증번호를 입력해주세요' });
      return;
    }
    setIsVerifying(true);
    setErrors({ ...errors, code: '' });
    try {
      const res = await verifyCode(formData.email, verificationCode);
      setIsEmailVerified(true);
      onUpdate({ emailVerifyToken: res.emailVerifyToken });
    } catch (e: any) {
      setErrors({ ...errors, code: e.message || '인증에 실패했습니다.' });
    } finally {
      setIsVerifying(false);
    }
  };

  const handleRegionToggle = (region: string) => {
    const newRegions = formData.regions.includes(region)
      ? formData.regions.filter((r: string) => r !== region)
      : [...formData.regions, region];
    setFormData({ ...formData, regions: newRegions });
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.nickname) newErrors.nickname = '닉네임을 입력해주세요';
    if (!formData.age) newErrors.age = '나이를 입력해주세요';
    if (!formData.gender) newErrors.gender = '성별을 선택해주세요';
    if (formData.regions.length === 0) newErrors.regions = '선호 지역을 선택해주세요';
    if (!formData.availability) newErrors.availability = '참여 가능 시간을 선택해주세요';
    if (!isEmailVerified) newErrors.email = '이메일 인증을 완료해주세요';
    if (!formData.password) newErrors.password = '비밀번호를 입력해주세요';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateForm()) {
      onUpdate(formData);
      onNext();
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-gray-900 mb-2">기본 정보를 입력해주세요</h2>
        <p className="text-gray-600">매칭을 위한 기본 정보가 필요해요</p>
      </div>

      {/* Nickname */}
      <div>
        <label className="block text-gray-700 mb-2">닉네임</label>
        <div className="relative">
          <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={formData.nickname}
            onChange={(e) => setFormData({ ...formData, nickname: e.target.value })}
            className={`w-full pl-11 pr-4 py-3 border rounded-xl focus:outline-none focus:ring-2 ${
              errors.nickname ? 'border-red-300 focus:ring-red-200' : 'border-gray-300 focus:ring-primary-200'
            }`}
            placeholder="닉네임을 입력하세요"
          />
        </div>
        {errors.nickname && <p className="mt-1 text-sm text-red-500">{errors.nickname}</p>}
      </div>

      {/* Age and Gender */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-gray-700 mb-2">나이</label>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="number"
              value={formData.age}
              onChange={(e) => setFormData({ ...formData, age: e.target.value })}
              className={`w-full pl-11 pr-4 py-3 border rounded-xl focus:outline-none focus:ring-2 ${
                errors.age ? 'border-red-300 focus:ring-red-200' : 'border-gray-300 focus:ring-primary-200'
              }`}
              placeholder="나이"
            />
          </div>
          {errors.age && <p className="mt-1 text-sm text-red-500">{errors.age}</p>}
        </div>

        <div>
          <label className="block text-gray-700 mb-2">성별</label>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setFormData({ ...formData, gender: 'male' })}
              className={`flex-1 py-3 rounded-xl border transition-all ${
                formData.gender === 'male'
                  ? 'bg-primary-500 text-white border-primary-500'
                  : 'bg-white text-gray-700 border-gray-300 hover:border-primary-300'
              }`}
            >
              남성
            </button>
            <button
              type="button"
              onClick={() => setFormData({ ...formData, gender: 'female' })}
              className={`flex-1 py-3 rounded-xl border transition-all ${
                formData.gender === 'female'
                  ? 'bg-primary-500 text-white border-primary-500'
                  : 'bg-white text-gray-700 border-gray-300 hover:border-primary-300'
              }`}
            >
              여성
            </button>
          </div>
          {errors.gender && <p className="mt-1 text-sm text-red-500">{errors.gender}</p>}
        </div>
      </div>

      {/* Regions */}
      <div>
        <label className="block text-gray-700 mb-2">
          <MapPin className="inline w-4 h-4 mr-1" />
          선호 지역 (복수 선택 가능)
        </label>
        <div className="flex flex-wrap gap-2">
          {regions.map((region) => (
            <button
              key={region}
              type="button"
              onClick={() => handleRegionToggle(region)}
              className={`px-4 py-2 rounded-full border transition-all ${
                formData.regions.includes(region)
                  ? 'bg-purple-500 text-white border-purple-500'
                  : 'bg-white text-gray-700 border-gray-300 hover:border-purple-300'
              }`}
            >
              {region}
            </button>
          ))}
        </div>
        {errors.regions && <p className="mt-1 text-sm text-red-500">{errors.regions}</p>}
      </div>

      {/* Availability */}
      <div>
        <label className="block text-gray-700 mb-2">참여 가능 시간</label>
        <div className="grid grid-cols-3 gap-3">
          {availabilityOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => setFormData({ ...formData, availability: option.value })}
              className={`py-3 rounded-xl border transition-all ${
                formData.availability === option.value
                  ? 'bg-primary-500 text-white border-primary-500'
                  : 'bg-white text-gray-700 border-gray-300 hover:border-primary-300'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
        {errors.availability && <p className="mt-1 text-sm text-red-500">{errors.availability}</p>}
      </div>

      {/* Email Verification */}
      <div>
        <label className="block text-gray-700 mb-2">이메일 인증</label>
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="email"
              value={formData.email}
              onChange={(e) => {
                setFormData({ ...formData, email: e.target.value });
                if (isEmailVerified) setIsEmailVerified(false);
              }}
              disabled={isEmailVerified}
              className={`w-full pl-11 pr-4 py-3 border rounded-xl focus:outline-none focus:ring-2 disabled:bg-gray-50 disabled:text-gray-500 ${
                errors.email ? 'border-red-300 focus:ring-red-200' : 'border-gray-300 focus:ring-primary-200'
              }`}
              placeholder="email@example.com"
            />
          </div>
          <button
            type="button"
            onClick={handleSendEmail}
            disabled={isEmailSending || isEmailVerified || !formData.email}
            className="px-4 py-3 bg-primary-50 text-primary-600 rounded-xl font-medium disabled:opacity-50 border border-primary-200 whitespace-nowrap transition-colors"
          >
            {isEmailVerified ? (
              <span className="flex items-center gap-1"><CheckCircle2 className="w-4 h-4" /> 인증 완료</span>
            ) : isEmailSending ? (
              '발송 중...'
            ) : isEmailSent ? (
              '재발송'
            ) : (
              '인증번호 받기'
            )}
          </button>
        </div>
        {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email}</p>}

        {isEmailSent && !isEmailVerified && (
          <div className="mt-3 flex gap-2">
            <div className="relative flex-1">
              <input
                type="text"
                value={verificationCode}
                onChange={(e) => setVerificationCode(e.target.value)}
                placeholder="인증번호 6자리"
                maxLength={6}
                className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 ${
                  errors.code ? 'border-red-300 focus:ring-red-200' : 'border-gray-300 focus:ring-primary-200'
                }`}
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-red-500 font-medium">
                {formatTime(timeLeft)}
              </span>
            </div>
            <button
              type="button"
              onClick={handleVerifyCode}
              disabled={isVerifying || !verificationCode || verificationCode.length < 6}
              className="px-6 py-3 bg-primary-600 text-white rounded-xl font-medium disabled:opacity-50 whitespace-nowrap hover:bg-primary-700 transition-colors"
            >
              {isVerifying ? '확인 중...' : '확인'}
            </button>
          </div>
        )}
        {errors.code && <p className="mt-1 text-sm text-red-500">{errors.code}</p>}
      </div>

      {/* Password */}
      <div>
        <label className="block text-gray-700 mb-2">비밀번호</label>
        <div className="relative">
          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="password"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            className={`w-full pl-11 pr-4 py-3 border rounded-xl focus:outline-none focus:ring-2 ${
              errors.password ? 'border-red-300 focus:ring-red-200' : 'border-gray-300 focus:ring-primary-200'
            }`}
            placeholder="비밀번호를 입력하세요"
          />
        </div>
        {errors.password && <p className="mt-1 text-sm text-red-500">{errors.password}</p>}
      </div>

      {/* Buttons */}
      <div className="flex gap-3 mt-8">
        <button
          onClick={onCancel}
          className="flex-1 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors"
        >
          취소
        </button>
        <button
          onClick={handleNext}
          disabled={!isEmailVerified}
          className={`flex-1 py-3 rounded-xl transition-all ${
            isEmailVerified
              ? 'bg-gradient-to-r from-primary-500 to-primary-400 text-white hover:from-primary-600 hover:to-primary-500'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          신분증 인증(OCR) 단계로 이동
        </button>
      </div>
    </div>
  );
}
