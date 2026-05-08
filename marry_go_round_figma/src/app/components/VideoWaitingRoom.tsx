import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { WebcamPreview } from './waiting-room/WebcamPreview';
import { DeviceStatusPanel } from './waiting-room/DeviceStatusPanel';
import { CountdownTimer } from './waiting-room/CountdownTimer';
import { MemoArea } from './waiting-room/MemoArea';
import { Heart } from 'lucide-react';

interface VideoWaitingRoomProps {
  onClose: () => void;
  onEnter: () => void;
}

export function VideoWaitingRoom({ onClose, onEnter }: VideoWaitingRoomProps) {
  const [cameraOn, setCameraOn] = useState(true);
  const [micOn, setMicOn] = useState(true);
  const [micLevel, setMicLevel] = useState(0);
  const [memo, setMemo] = useState('');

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
    if (entryStatus === 'before') return '시작 10분 전부터 입장 가능합니다';
    if (entryStatus === 'open') return '현재 입장 가능 상태';
    return '입장 마감';
  };

  return (
    <div className="fixed inset-0 bg-zinc-50 flex flex-col">
      {/* Header */}
      <nav className="fixed top-0 w-full z-50 bg-white border-b border-zinc-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] antialiased">
        <div className="flex justify-between items-center max-w-7xl mx-auto px-6 h-20">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="Marry Go Round 로고" className="h-8 w-auto object-contain" />
            <span className="text-xl font-bold tracking-tight text-primary-600 font-display-lg hidden md:block flex items-center gap-1">
              M<Heart className="w-4 h-4 inline fill-[#ba1a1a] text-[#ba1a1a]" />RRY Go Round
            </span>
          </div>
          <div className="flex items-center gap-6">
            <CountdownTimer
              sessionStartTime={sessionStartTime}
              currentTime={currentTime}
              statusMessage={getStatusMessage()}
              entryStatus={entryStatus}
            />
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-zinc-100 text-zinc-500 hover:text-zinc-700 transition-all active:scale-95"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="flex-1 flex gap-4 p-6 pt-24 max-w-7xl mx-auto w-full">
        {/* Left: Webcam + Memo + Button */}
        <div className="flex-1 flex flex-col gap-4 min-w-0">
          <div className="bg-white rounded-2xl shadow-sm border border-zinc-100 overflow-hidden flex-1">
            <WebcamPreview cameraOn={cameraOn} />
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-zinc-100 p-5">
            <MemoArea value={memo} onChange={setMemo} />
            <button
              onClick={onEnter}
              disabled={!canEnter}
              className={`mt-4 w-full py-4 rounded-xl font-label-md text-label-md transition-all active:scale-95 ${
                canEnter
                  ? 'bg-primary-600 text-white hover:bg-primary-700 shadow-[0_4px_14px_rgba(219,39,119,0.3)]'
                  : 'bg-zinc-100 text-zinc-400 cursor-not-allowed'
              }`}
            >
              {entryStatus === 'before'
                ? '입장 대기 중...'
                : entryStatus === 'closed'
                ? '입장 마감됨'
                : isReady
                ? '입장하기'
                : '카메라와 마이크를 켜주세요'}
            </button>
            {entryStatus === 'open' && !isReady && (
              <p className="text-center text-sm text-yellow-700 bg-yellow-50 border border-yellow-200 py-2 px-4 rounded-xl mt-3 font-body-md">
                ⚠️ 카메라와 마이크를 모두 켜야 입장할 수 있습니다
              </p>
            )}
          </div>
        </div>

        {/* Right: Device Status */}
        <div className="w-80 shrink-0 bg-white rounded-2xl shadow-sm border border-zinc-100 overflow-y-auto">
          <DeviceStatusPanel
            cameraOn={cameraOn}
            micOn={micOn}
            micLevel={micLevel}
            onCameraToggle={() => setCameraOn(!cameraOn)}
            onMicToggle={() => setMicOn(!micOn)}
          />
        </div>
      </div>
    </div>
  );
}
