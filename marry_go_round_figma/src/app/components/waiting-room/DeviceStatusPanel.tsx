import { Video, VideoOff, Mic, MicOff, CheckCircle2, AlertCircle } from 'lucide-react';

interface DeviceStatusPanelProps {
  cameraOn: boolean;
  micOn: boolean;
  micLevel: number;
  onCameraToggle: () => void;
  onMicToggle: () => void;
}

export function DeviceStatusPanel({
  cameraOn,
  micOn,
  micLevel,
  onCameraToggle,
  onMicToggle,
}: DeviceStatusPanelProps) {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h3 className="text-white mb-4">기기 설정</h3>

        {/* Camera Control */}
        <div className="bg-gray-700/50 rounded-xl p-4 mb-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              {cameraOn ? (
                <Video className="w-5 h-5 text-green-400" />
              ) : (
                <VideoOff className="w-5 h-5 text-red-400" />
              )}
              <span className="text-white">카메라</span>
            </div>
            <button
              onClick={onCameraToggle}
              className={`px-4 py-2 rounded-lg transition-all ${
                cameraOn
                  ? 'bg-green-500 hover:bg-green-600 text-white'
                  : 'bg-gray-600 hover:bg-gray-500 text-gray-200'
              }`}
            >
              {cameraOn ? 'ON' : 'OFF'}
            </button>
          </div>
          <div className="flex items-start gap-2 text-sm">
            {cameraOn ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                <p className="text-green-400">카메라 정상 작동 중</p>
              </>
            ) : (
              <>
                <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                <p className="text-red-400">카메라를 켜주세요</p>
              </>
            )}
          </div>
        </div>

        {/* Microphone Control */}
        <div className="bg-gray-700/50 rounded-xl p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              {micOn ? (
                <Mic className="w-5 h-5 text-green-400" />
              ) : (
                <MicOff className="w-5 h-5 text-red-400" />
              )}
              <span className="text-white">마이크</span>
            </div>
            <button
              onClick={onMicToggle}
              className={`px-4 py-2 rounded-lg transition-all ${
                micOn
                  ? 'bg-green-500 hover:bg-green-600 text-white'
                  : 'bg-gray-600 hover:bg-gray-500 text-gray-200'
              }`}
            >
              {micOn ? 'ON' : 'OFF'}
            </button>
          </div>

          {/* Microphone Level Indicator */}
          {micOn && (
            <div className="mb-3">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs text-gray-400">음량 레벨</span>
              </div>
              <div className="h-2 bg-gray-600 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-green-400 to-green-500 transition-all duration-100"
                  style={{ width: `${micLevel}%` }}
                />
              </div>
            </div>
          )}

          <div className="flex items-start gap-2 text-sm">
            {micOn ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                <p className="text-green-400">마이크 테스트 완료</p>
              </>
            ) : (
              <>
                <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                <p className="text-red-400">마이크를 켜주세요</p>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Device Check Summary */}
      <div className="border-t border-gray-700 pt-6">
        <h4 className="text-white mb-3">준비 상태</h4>
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            {cameraOn ? (
              <CheckCircle2 className="w-5 h-5 text-green-400" />
            ) : (
              <AlertCircle className="w-5 h-5 text-gray-500" />
            )}
            <span className={cameraOn ? 'text-green-400' : 'text-gray-500'}>
              카메라 확인
            </span>
          </div>
          <div className="flex items-center gap-2">
            {micOn ? (
              <CheckCircle2 className="w-5 h-5 text-green-400" />
            ) : (
              <AlertCircle className="w-5 h-5 text-gray-500" />
            )}
            <span className={micOn ? 'text-green-400' : 'text-gray-500'}>
              마이크 확인
            </span>
          </div>
        </div>
      </div>

      {/* Tips */}
      <div className="bg-purple-900/30 border border-purple-700/50 rounded-xl p-4">
        <h4 className="text-purple-300 mb-2 text-sm">💡 준비 팁</h4>
        <ul className="text-xs text-purple-200 space-y-1">
          <li>• 조용한 환경에서 진행해주세요</li>
          <li>• 밝은 곳에서 얼굴이 잘 보이도록 해주세요</li>
          <li>• 이어폰 사용을 권장합니다</li>
        </ul>
      </div>
    </div>
  );
}
