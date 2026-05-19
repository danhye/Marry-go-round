import { useState, useEffect, useRef } from 'react';
import { useNavigate, useParams } from 'react-router';
import { OpenVidu, Publisher } from 'openvidu-browser';

import { getOpenViduToken, getSessionMemo, updateSessionMemo } from '../../api/session';
import {
  fastForwardDurationSeconds,
  isFastForwardMockMode,
} from './video-fast-forward-mode';

interface VideoWaitingRoomProps {
  sessionId?: string;
  onClose?: () => void;
  onEnter?: () => void;
}

export function VideoWaitingRoom({ sessionId: propSessionId, onClose }: VideoWaitingRoomProps) {
  const { sessionId: paramSessionId } = useParams<{ sessionId: string }>();
  const sessionId = propSessionId || paramSessionId;
  const navigate = useNavigate();
  const [memo, setMemo] = useState('');
  const isMemoLoaded = useRef(false);
  const isEnteringVideoCall = useRef(false);

  // OpenVidu Token State
  const [openViduToken, setOpenViduToken] = useState<string | null>(null);
  const [isTokenLoading, setIsTokenLoading] = useState(true);

  // 🚀 남은 시간(초)을 관리하는 상태
  const [remainSeconds, setRemainSeconds] = useState<number | null>(null);

  // 카메라 상태 관리
  const videoRef = useRef<HTMLVideoElement>(null);
  const [publisher, setPublisher] = useState<Publisher | null>(null);
  const [cameraError, setCameraError] = useState<string | null>(null);

  // ──────────────────────────────────────────────────────────
  // 0️⃣ 토큰 발급 로직
  // ──────────────────────────────────────────────────────────
  useEffect(() => {
    if (!sessionId) {
      alert('세션 정보를 찾을 수 없습니다.');
      navigate('/lobby');
      return;
    }

    const fetchToken = async () => {
      if (isFastForwardMockMode) {
        setIsTokenLoading(false);
        setOpenViduToken(null);
        setRemainSeconds(fastForwardDurationSeconds);
        return;
      }

      try {
        setIsTokenLoading(true);
        const data = await getOpenViduToken(sessionId);
        setOpenViduToken(data.openViduToken);
        
        // 🚀 [수정] 백엔드가 내려준 진짜 남은 시간(대기방 10분 or 라운드간 1분)으로 세팅
        if (isFastForwardMockMode) {
          setRemainSeconds(fastForwardDurationSeconds);
        } else if (data.remainSeconds > 0) {
          setRemainSeconds(data.remainSeconds);
        } else {
          setRemainSeconds(0);
        }
      } catch (error: any) {
        console.error('토큰 발급 실패:', error);
        alert('아직 대기방에 입장할 수 없거나 접근 권한이 없습니다.');
        navigate('/lobby');
      } finally {
        setIsTokenLoading(false);
      }
    };

    fetchToken();
  }, [sessionId, navigate]);

  // 🚀 계산된 남은 시간부터 1초씩 깎아내려가는 클라이언트 타이머
  useEffect(() => {
    if (remainSeconds === null || remainSeconds <= 0) return;

    const interval = setInterval(() => {
      setRemainSeconds((prev) => {
        if (prev === null) return null;
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [remainSeconds]);

  // 🚀 0초가 되면 안전하게 라우팅 (렌더링 도중 호출 방지)
  useEffect(() => {
    if (remainSeconds === 0 && sessionId) {
      if (isEnteringVideoCall.current) return;
      isEnteringVideoCall.current = true;

      updateSessionMemo(sessionId, memo)
        .catch((error) => console.error('대기방 메모 최종 저장 실패:', error))
        .finally(() => navigate(`/video-call/${sessionId}`));
    }
  }, [memo, remainSeconds, sessionId, navigate]);

  useEffect(() => {
    if (!sessionId) return;

    isMemoLoaded.current = false;
    getSessionMemo(sessionId)
      .then((response) => {
        setMemo(response.content ?? '');
        window.setTimeout(() => {
          isMemoLoaded.current = true;
        }, 100);
      })
      .catch((error) => {
        console.error('대기방 메모 조회 실패:', error);
        isMemoLoaded.current = true;
      });
  }, [sessionId]);

  useEffect(() => {
    if (!sessionId || !isMemoLoaded.current) return;

    const saveTimer = window.setTimeout(() => {
      updateSessionMemo(sessionId, memo).catch((error) => {
        console.error('대기방 메모 저장 실패:', error);
      });
    }, 500);

    return () => window.clearTimeout(saveTimer);
  }, [memo, sessionId]);

  // ──────────────────────────────────────────────────────────
  // 2️⃣ OpenVidu 로컬 카메라 켜기 (대기실 거울)
  // ──────────────────────────────────────────────────────────
  useEffect(() => {
    const ov = new OpenVidu();
    let pub: Publisher;

    const initCamera = async () => {
      try {
        pub = await ov.initPublisherAsync(undefined, {
          audioSource: undefined,
          videoSource: undefined,
          publishAudio: true,
          publishVideo: true,
          resolution: '1280x720',
          frameRate: 30,
          insertMode: 'APPEND',
          mirror: true,
        });
        setPublisher(pub);
      } catch (error: any) {
        if (error.name === 'DEVICE_ACCESS_DENIED') {
          setCameraError('브라우저 설정에서 카메라 권한을 허용해주세요.');
        } else {
          setCameraError('카메라 장치를 찾을 수 없습니다.');
        }
      }
    };

    initCamera();

    // 컴포넌트 꺼질 때 카메라 불빛 끄기 (메모리 누수 방지)
    return () => {
      if (pub) {
        pub.stream.getMediaStream().getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  useEffect(() => {
    if (publisher && videoRef.current) {
      publisher.addVideoElement(videoRef.current);
    }
  }, [publisher]);

  const formatTime = (secs: number | null) => {
    if (secs === null) return '00:00';
    const m = Math.floor(secs / 60).toString().padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  if (isTokenLoading) {
    return (
      <div className="h-screen w-full relative flex items-center justify-center overflow-hidden bg-[#FCFCFC]">
        <style>{`
          @import url('https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css');
          @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600&display=swap');
          @import url('https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@300;400;700;900&display=swap');
          @import url('https://fonts.googleapis.com/css2?family=Gowun+Batang:wght@400;700&display=swap');

          .font-pretendard { font-family: 'Pretendard', sans-serif; }
          .font-playfair { font-family: 'Playfair Display', serif; }
          .font-serif-kr { font-family: 'Noto Serif KR', serif; }
          .font-gowun { font-family: 'Gowun Batang', serif; }
        `}</style>
        
        {/* 블러된 배경 꽃 이미지 */}
        <div 
          className="absolute inset-0 z-0 bg-cover scale-105 origin-center filter blur-[6px] opacity-25"
          style={{ 
            backgroundImage: "url('/vintage-flowers.jpg')",
            backgroundPosition: '50% 25%'
          }}
        />
        
        {/* 가독성을 위한 레이어 */}
        <div className="absolute inset-0 z-0 bg-[#FCFCFC]/80 pointer-events-none" />

        <div className="relative z-10 flex flex-col items-center gap-6 text-center max-w-md px-6 font-pretendard">
          <div className="relative flex items-center justify-center">
            {/* Elegant pulse outer ring */}
            <div className="absolute w-20 h-20 rounded-full border border-[#8B0000]/30 animate-ping duration-1000" />
            <div className="w-16 h-16 rounded-full border-4 border-zinc-100 border-t-[#8B0000] animate-spin" />
            <span className="material-symbols-outlined text-[24px] text-[#8B0000] absolute animate-pulse">
              favorite
            </span>
          </div>
          
          <div className="flex flex-col gap-2 font-pretendard">
            <h2 className="font-playfair font-normal text-3xl md:text-4xl text-[#111111] tracking-tight">Marry-go-round</h2>
            <div className="w-12 h-[1px] bg-[#8B0000] mx-auto my-1" />
            <p className="font-gowun text-[#8B0000] text-lg font-bold tracking-tight">
              화상 서버에 연결 중입니다...
            </p>
            <p className="text-zinc-500 text-xs font-light tracking-tight break-keep">
              소중한 인연을 마주하기 위해 준비하고 있습니다. 잠시만 기다려 주세요.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen w-full flex overflow-hidden font-pretendard bg-[#FCFCFC] relative" onClick={onClose ? undefined : undefined}>
      <style>{`
        @import url('https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css');
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@300;400;700;900&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Gowun+Batang:wght@400;700&display=swap');

        .font-pretendard { font-family: 'Pretendard', sans-serif; }
        .font-playfair { font-family: 'Playfair Display', serif; }
        .font-serif-kr { font-family: 'Noto Serif KR', serif; }
        .font-gowun { font-family: 'Gowun Batang', serif; }
      `}</style>

      {/* 은은한 배경 꽃 이미지 */}
      <div 
        className="absolute inset-0 z-0 bg-cover scale-105 origin-center filter blur-[8px] opacity-10 pointer-events-none"
        style={{ 
          backgroundImage: "url('/vintage-flowers.jpg')",
          backgroundPosition: '50% 25%'
        }}
      />

      {/* ─── Camera Preview Area ─── */}
      <div className="flex-1 flex flex-col pl-8 pr-4 pt-8 pb-0 min-w-0 overflow-hidden relative z-10">
        <div className="flex-1 relative overflow-hidden rounded-t-[24px] rounded-b-none bg-zinc-900 flex items-center justify-center min-h-0 border-t border-x border-zinc-200/50 shadow-[0_-4px_24px_rgba(0,0,0,0.04)]">
          {publisher ? (
            <video ref={videoRef} autoPlay playsInline muted className="absolute inset-0 w-full h-full object-cover" />
          ) : cameraError ? (
            <div className="flex flex-col items-center gap-4 z-10 select-none text-red-400">
              <span className="material-symbols-outlined text-[60px]">videocam_off</span>
              <span className="text-sm font-medium">{cameraError}</span>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-4 opacity-60 z-10 select-none text-zinc-400">
              <span className="material-symbols-outlined text-[90px]">videocam</span>
              <span className="text-sm font-medium animate-pulse">카메라 켜는 중...</span>
            </div>
          )}

          {/* 은은한 화면 오버레이 배지들 */}
          <div className="absolute top-4 right-4 z-10 flex items-center gap-1.5 bg-black/60 backdrop-blur-sm px-3 py-1.5 rounded-full text-xs font-semibold text-white">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            내 비디오 (대기 중)
          </div>

          <div className="absolute bottom-4 left-4 z-10 bg-black/60 backdrop-blur-sm text-white/90 text-xs px-3.5 py-2 rounded-xl select-none max-w-xs break-keep">
            <p className="font-semibold text-white mb-0.5">매칭 대기실 안내</p>
            <p className="text-[10px] text-white/70 font-light leading-relaxed">
              카메라와 조명을 조절하여 첫인상을 멋지게 연출해 보세요. 대화에 어울리는 메모를 작성해 두는 것도 좋습니다.
            </p>
          </div>
        </div>
      </div>

      {/* ─── Right Panel ─── */}
      <div className="w-[360px] shrink-0 flex flex-col gap-6 pt-8 pb-8 px-6 overflow-hidden bg-white/70 backdrop-blur-2xl border-l border-zinc-200/50 shadow-[-4px_0_24px_rgba(0,0,0,0.02)] relative z-10">
        <div className="shrink-0 flex flex-col items-center gap-3">
          <span className="text-xs font-bold text-zinc-400 tracking-widest uppercase">다음 매칭까지</span>
          <div className="flex items-center gap-3">

            {/* Heart Hourglass SVG (포인트 컬러 #8B0000 매칭) */}
            <div className="w-10 h-14 shrink-0">
              <svg viewBox="0 0 64 80" className="w-full h-full overflow-visible" fill="none" xmlns="http://www.w3.org/2000/svg">
                <line x1="14" y1="6" x2="50" y2="6" stroke="#8B0000" strokeWidth="5" strokeLinecap="round" />
                <line x1="14" y1="74" x2="50" y2="74" stroke="#8B0000" strokeWidth="5" strokeLinecap="round" />
                <path d="M18 8 C18 30, 30 38, 32 40 C34 38, 46 30, 46 8" stroke="#ffcdd2" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M18 72 C18 50, 30 42, 32 40 C34 42, 46 50, 46 72" stroke="#ffcdd2" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="32" cy="45" r="2.5" fill="#8B0000" className="animate-[fall_1.5s_infinite_linear]" />
                <circle cx="32" cy="35" r="2.5" fill="#8B0000" className="animate-[fall_1.5s_infinite_linear_0.75s]" />
                <path className="animate-pulse" style={{ transformBox: 'fill-box', transformOrigin: 'center' }} d="M32 68 C32 68, 22 57, 22 51 C22 46, 26 43, 30.5 43 C33 43, 35 44.5, 36 46 C37 44.5, 39 43, 41.5 43 C46 43, 50 46, 50 51 C50 57, 32 68, 32 68 Z" fill="url(#hgWR)" />
                <defs>
                  <linearGradient id="hgWR" x1="22" y1="43" x2="50" y2="68" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#8B0000" /><stop offset="1" stopColor="#d32f2f" />
                  </linearGradient>
                </defs>
                <style>{`@keyframes fall{0%{transform:translateY(-12px);opacity:0}20%{opacity:1}80%{opacity:1}100%{transform:translateY(22px);opacity:0}}`}</style>
              </svg>
            </div>

            {/* 🚀 받아온 시간으로 변환된 타이머 표시! */}
            <span className="text-[48px] leading-none font-black text-zinc-800 tracking-tighter font-display-lg">
              {formatTime(remainSeconds)}
            </span>
          </div>
        </div>

        <hr className="border-zinc-200 shrink-0" />

        <div className="flex-1 min-h-0 flex flex-col gap-3">
          <div className="flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#8B0000] text-[18px]">edit_note</span>
              <h3 className="text-sm font-bold text-zinc-700">메모</h3>
            </div>
            <span className="flex items-center gap-1.5 text-[11px] font-bold text-zinc-400">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
              자동 저장됨
            </span>
          </div>
          <textarea
            value={memo}
            onChange={e => setMemo(e.target.value)}
            placeholder="대화 내용이나 기억하고 싶은 점을 적어보세요."
            className="flex-1 min-h-0 w-full bg-zinc-50/50 rounded-2xl p-4 text-zinc-700 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[#8B0000]/20 border border-zinc-200/60 transition-all placeholder:text-zinc-400"
          />
        </div>
      </div>
    </div>
  );
}
