import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { WebcamPreview } from './waiting-room/WebcamPreview';
import { DeviceStatusPanel } from './waiting-room/DeviceStatusPanel';
import { CountdownTimer } from './waiting-room/CountdownTimer';
import { MemoArea } from './waiting-room/MemoArea';
import { PaperCard, TapeStrip, BulletinPin } from './PaperTextures';

interface VideoWaitingRoomProps {
  onClose: () => void;
  onEnter: () => void;
}

export function VideoWaitingRoom({ onClose, onEnter }: VideoWaitingRoomProps) {
  const [cameraOn, setCameraOn] = useState(true);
  const [micOn, setMicOn] = useState(true);
  const [micLevel, setMicLevel] = useState(0);
  const [memo, setMemo] = useState('');

  // Simulate session start time (10 minutes from now for demo)
  const sessionStartTime = new Date(Date.now() + 10 * 60 * 1000);
  const entryOpenTime = new Date(sessionStartTime.getTime() - 10 * 60 * 1000);
  const entryCloseTime = sessionStartTime;

  const [currentTime, setCurrentTime] = useState(new Date());
  const [entryStatus, setEntryStatus] = useState<'before' | 'open' | 'closed'>('before');

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setCurrentTime(now);

      if (now < entryOpenTime) {
        setEntryStatus('before');
      } else if (now >= entryOpenTime && now < entryCloseTime) {
        setEntryStatus('open');
      } else {
        setEntryStatus('closed');
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Simulate microphone level animation
  useEffect(() => {
    if (!micOn) {
      setMicLevel(0);
      return;
    }

    const interval = setInterval(() => {
      setMicLevel(Math.random() * 100);
    }, 100);

    return () => clearInterval(interval);
  }, [micOn]);

  const isReady = cameraOn && micOn;
  const canEnter = entryStatus === 'open' && isReady;

  const getStatusMessage = () => {
    if (entryStatus === 'before') {
      return '시작 10분 전부터 입장 가능합니다';
    } else if (entryStatus === 'open') {
      return '현재 입장 가능 상태';
    } else {
      return '입장 마감';
    }
  };

  return (
    <div className="fixed inset-0 z-50" style={{
      backgroundImage: `url("data:image/svg+xml,%3Csvg width='200' height='200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' /%3E%3CfeColorMatrix values='0 0 0 0 0.85 0 0 0 0 0.75 0 0 0 0 0.6 0 0 0 1 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
      backgroundColor: '#C4A57B',
    }}>
      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute top-6 right-6 z-10 p-3 bg-white hover:bg-pink-50 rounded-full text-gray-700 transition-all shadow-lg border-3 border-white transform hover:scale-110 hover:rotate-12"
      >
        <X className="w-6 h-6" />
      </button>

      <div className="h-full flex flex-col p-6 gap-4">
        {/* Top Section - Countdown Timer */}
        <div className="relative">
          <PaperCard rotation={-0.5} shadow="heavy" texture="white" className="rounded-3xl border-4 border-white/50 px-6 py-4">
            <TapeStrip type="washi" rotation={-3} className="-top-3 left-20 w-32 h-8" />
            <BulletinPin className="top-4 right-8" color="#FF69B4" />

            <CountdownTimer
              sessionStartTime={sessionStartTime}
              currentTime={currentTime}
              statusMessage={getStatusMessage()}
              entryStatus={entryStatus}
            />
          </PaperCard>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex gap-4 overflow-hidden">
          {/* Center - Webcam Preview */}
          <div className="flex-1 relative">
            <PaperCard rotation={0.5} shadow="heavy" texture="white" className="h-full rounded-3xl border-4 border-white/50 flex items-center justify-center overflow-hidden">
              <TapeStrip type="frosted" rotation={4} className="-top-3 right-16 w-40 h-8" />
              <BulletinPin className="top-6 left-8" color="#6EC1E4" />

              {/* Decorative sticker */}
              <div className="absolute -top-6 -right-6 w-20 h-20 bg-gradient-to-br from-purple-300 to-pink-300 rounded-full border-4 border-white shadow-xl flex items-center justify-center text-3xl transform rotate-12">
                📹
              </div>

              <WebcamPreview cameraOn={cameraOn} />
            </PaperCard>
          </div>

          {/* Right Panel - Device Status */}
          <div className="w-80 relative flex-shrink-0">
            <PaperCard rotation={-1} shadow="heavy" texture="white" className="h-full rounded-3xl border-4 border-white/50 overflow-hidden">
              <TapeStrip type="washi" rotation={-5} className="-top-3 left-12 w-32 h-8" />
              <BulletinPin className="top-6 right-6" color="#FFD93D" />

              <div className="h-full overflow-y-auto">
                <DeviceStatusPanel
                  cameraOn={cameraOn}
                  micOn={micOn}
                  micLevel={micLevel}
                  onCameraToggle={() => setCameraOn(!cameraOn)}
                  onMicToggle={() => setMicOn(!micOn)}
                />
              </div>
            </PaperCard>
          </div>
        </div>

        {/* Bottom Section - Memo and Entry Button */}
        <div className="relative">
          <PaperCard rotation={0.5} shadow="heavy" texture="white" className="rounded-3xl border-4 border-white/50 px-6 py-4">
            <TapeStrip type="frosted" rotation={3} className="-top-3 right-20 w-40 h-8" />
            <BulletinPin className="top-4 left-8" color="#B388EB" />

            <div className="max-w-4xl mx-auto space-y-4">
              <MemoArea value={memo} onChange={setMemo} />

              <button
                onClick={onEnter}
                disabled={!canEnter}
                className={`w-full py-4 rounded-2xl font-korean-heading transition-all transform border-3 border-white shadow-lg ${
                  canEnter
                    ? 'bg-gradient-to-r from-[#FFB3D9] to-[#D9B3FF] text-[#C2185B] hover:scale-105 hover:rotate-1 hover:shadow-xl'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                {entryStatus === 'before'
                  ? '입장 대기 중...'
                  : entryStatus === 'closed'
                  ? '입장 마감됨'
                  : isReady
                  ? '입장 준비 완료'
                  : '카메라와 마이크를 켜주세요'}
              </button>

              {entryStatus === 'open' && !isReady && (
                <p className="text-center font-korean-body text-yellow-700 bg-yellow-100 py-2 px-4 rounded-2xl border-2 border-yellow-300">
                  ⚠️ 카메라와 마이크를 모두 켜야 입장할 수 있습니다
                </p>
              )}
            </div>
          </PaperCard>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="fixed bottom-10 left-10 text-4xl opacity-20 pointer-events-none transform rotate-12">🎥</div>
      <div className="fixed top-32 right-20 text-3xl opacity-15 pointer-events-none transform -rotate-12">✨</div>
    </div>
  );
}
