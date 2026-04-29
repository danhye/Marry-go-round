import { useState } from 'react';
import { User, Mail, Lock, MapPin, Calendar } from 'lucide-react';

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
    if (!formData.email) newErrors.email = '이메일을 입력해주세요';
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
              errors.nickname ? 'border-red-300 focus:ring-red-200' : 'border-gray-300 focus:ring-pink-200'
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
                errors.age ? 'border-red-300 focus:ring-red-200' : 'border-gray-300 focus:ring-pink-200'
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
                  ? 'bg-pink-500 text-white border-pink-500'
                  : 'bg-white text-gray-700 border-gray-300 hover:border-pink-300'
              }`}
            >
              남성
            </button>
            <button
              type="button"
              onClick={() => setFormData({ ...formData, gender: 'female' })}
              className={`flex-1 py-3 rounded-xl border transition-all ${
                formData.gender === 'female'
                  ? 'bg-pink-500 text-white border-pink-500'
                  : 'bg-white text-gray-700 border-gray-300 hover:border-pink-300'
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
                  ? 'bg-pink-500 text-white border-pink-500'
                  : 'bg-white text-gray-700 border-gray-300 hover:border-pink-300'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
        {errors.availability && <p className="mt-1 text-sm text-red-500">{errors.availability}</p>}
      </div>

      {/* Email */}
      <div>
        <label className="block text-gray-700 mb-2">이메일</label>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className={`w-full pl-11 pr-4 py-3 border rounded-xl focus:outline-none focus:ring-2 ${
              errors.email ? 'border-red-300 focus:ring-red-200' : 'border-gray-300 focus:ring-pink-200'
            }`}
            placeholder="email@example.com"
          />
        </div>
        {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email}</p>}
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
              errors.password ? 'border-red-300 focus:ring-red-200' : 'border-gray-300 focus:ring-pink-200'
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
          className="flex-1 py-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-xl hover:from-pink-600 hover:to-purple-600 transition-all"
        >
          다음
        </button>
      </div>
    </div>
  );
}
