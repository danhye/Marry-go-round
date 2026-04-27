import { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, useParams } from 'react-router';
import { useAuth } from '../auth';
import { usePairChat } from '../websocket';
import { useWebRtcCall } from '../webrtc';

// ─── Constants ────────────────────────────────────────────────────────────────
const ROUND_DURATION = 155;
const TOTAL_ROUNDS = 5;
const CURRENT_ROUND = 2;

// ─── Types ────────────────────────────────────────────────────────────────────
interface Msg {
  id: number | string;
  text: string;
  isMatch: boolean;
  time: string;
  isSystem?: boolean;
}

// ─── Mock Data ─────────────────────────────────────────────────────────────────
const MATCH = {
  name: 'Alex J.',
  age: 28,
  taglineKey: 'liveVideo.match.tagline',
  videoSrc:
    'https://images.unsplash.com/photo-1776466336437-b30d0ef94cee?w=1400&h=900&fit=crop&q=85',
  interestKeys: ['matches.interests.travel', 'matches.interests.photography', 'liveVideo.match.coffee'],
};

const USER = {
  name: 'Sarah M.',
  videoSrc:
    'https://images.unsplash.com/photo-1672622933740-52331291f511?w=900&h=900&fit=crop&q=85',
};

// ─── CSS Keyframes ────────────────────────────────────────────────────────────
const ANIM_STYLES = `
  @keyframes waveBar {
    0%, 100% { transform: scaleY(0.35); }
    50%       { transform: scaleY(1); }
  }
  @keyframes urgentPulse {
    0%, 100% { opacity: 1;   transform: scale(1); }
    50%       { opacity: 0.7; transform: scale(1.06); }
  }
  @keyframes floatHeart {
    0%   { transform: translateY(0)    scale(1);   opacity: 1; }
    100% { transform: translateY(-90px) scale(0.4); opacity: 0; }
  }
  @keyframes heartBeat {
    0%   { transform: scale(1); }
    30%  { transform: scale(1.45); }
    65%  { transform: scale(0.92); }
    100% { transform: scale(1); }
  }
  @keyframes screenFlash {
    0%, 100% { opacity: 0; }
    50%      { opacity: 1; }
  }
  @keyframes fadeInUp {
    from { transform: translateY(24px); opacity: 0; }
    to   { transform: translateY(0);    opacity: 1; }
  }
  @keyframes slideInRight {
    from { transform: translateX(32px); opacity: 0; }
    to   { transform: translateX(0);    opacity: 1; }
  }
  @keyframes glowPulse {
    0%, 100% { opacity: 0.6; }
    50%      { opacity: 1; }
  }
`;

// ─── Wave Visualizer ──────────────────────────────────────────────────────────
function WaveViz({ color }: { color: string }) {
  const bars = [3, 7, 11, 5, 9, 4, 10, 6, 8, 4, 7, 3];
  return (
    <div className="flex items-center gap-px" style={{ height: 16 }}>
      {bars.map((h, i) => (
        <div
          key={i}
          style={{
            width: 2,
            height: h * 1.8,
            backgroundColor: color,
            borderRadius: 4,
            transformOrigin: 'bottom',
            animation: `waveBar 0.95s ease-in-out infinite`,
            animationDelay: `${i * 0.085}s`,
          }}
        />
      ))}
    </div>
  );
}

// ─── Video Feed Panel ─────────────────────────────────────────────────────────
function VideoPanel({
  src,
  stream,
  name,
  tagline,
  interests,
  badge,
  badgeColor,
  isSpeaking,
  isMuted,
  isCameraOff,
  isMatch,
  isSelf,
}: {
  src: string;
  stream?: MediaStream | null;
  name: string;
  tagline?: string;
  interests?: string[];
  badge: string;
  badgeColor: string;
  isSpeaking: boolean;
  isMuted?: boolean;
  isCameraOff?: boolean;
  isMatch?: boolean;
  isSelf?: boolean;
}) {
  const { t } = useTranslation();
  const videoRef = useRef<HTMLVideoElement>(null);
  const glowCol  = isMatch ? '#06b6d4' : '#a855f7';
  const glowRgba = isMatch ? 'rgba(6,182,212,' : 'rgba(168,85,247,';

  useEffect(() => {
    if (videoRef.current && stream) {
      videoRef.current.srcObject = stream;
    }
  }, [stream]);

  return (
    <div
      className="relative flex-1 rounded-2xl overflow-hidden"
      style={{
        boxShadow: isSpeaking
          ? `0 0 0 2.5px ${glowCol}, 0 0 28px ${glowRgba}0.55), 0 0 60px ${glowRgba}0.22)`
          : '0 0 0 1px rgba(255,255,255,0.06)',
        transition: 'box-shadow 0.55s ease',
      }}
    >
      {/* ── Video / Camera-off ── */}
      {isCameraOff ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#0b0b18]">
          <div
            className="w-20 h-20 rounded-full overflow-hidden border-2"
            style={{ borderColor: glowCol, boxShadow: `0 0 20px ${glowRgba}0.4)` }}
          >
            <img src={src} alt={name} className="w-full h-full object-cover" />
          </div>
          <div className="flex items-center gap-2 text-[#9ca3af] text-sm">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.069A1 1 0 0121 8.871v6.258a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2zM3 3l18 18" />
            </svg>
            {t('liveVideo.cameraOff')}
          </div>
        </div>
      ) : stream ? (
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted={isSelf}
          className="absolute inset-0 w-full h-full object-cover"
          style={{
            filter: !isMatch ? 'brightness(0.88) saturate(0.93)' : 'none',
            transform: isSelf ? 'scaleX(-1)' : undefined,
          }}
        />
      ) : (
        <img
          src={src}
          alt={name}
          className="absolute inset-0 w-full h-full object-cover"
          style={{ filter: !isMatch ? 'brightness(0.88) saturate(0.93)' : 'none' }}
        />
      )}

      {/* Vignettes */}
      <div className="absolute inset-0 bg-gradient-to-t  from-black/80 via-transparent to-black/35 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r  from-black/20 via-transparent to-black/20 pointer-events-none" />

      {/* Speaking ambient glow */}
      {isSpeaking && !isCameraOff && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(ellipse at 50% 115%, ${glowRgba}0.09) 0%, transparent 60%)`,
            animation: 'glowPulse 2s ease-in-out infinite',
          }}
        />
      )}

      {/* TOP-LEFT: badge */}
      <div className="absolute top-4 left-4">
        <div
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full backdrop-blur-md border"
          style={{
            background: `${glowRgba}0.14)`,
            borderColor: `${glowRgba}0.35)`,
          }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full animate-pulse"
            style={{ backgroundColor: glowCol }}
          />
          <span className="text-xs font-semibold tracking-wide" style={{ color: glowCol }}>
            {badge}
          </span>
        </div>
      </div>

      {/* TOP-RIGHT: muted or connection quality */}
      <div className="absolute top-4 right-4 flex flex-col items-end gap-2">
        {isMuted && (
          <div
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full backdrop-blur-md border"
            style={{
              background: 'rgba(239,68,68,0.18)',
              borderColor: 'rgba(239,68,68,0.45)',
            }}
          >
            <svg className="w-3.5 h-3.5 text-[#ef4444]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15zM17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
            </svg>
            <span className="text-xs text-[#ef4444]">{t('liveVideo.muted')}</span>
          </div>
        )}
        {isMatch && (
          <div className="flex flex-col items-center gap-0.5 backdrop-blur-md px-2 py-1.5 rounded-lg bg-[rgba(6,182,212,0.1)] border border-[rgba(6,182,212,0.2)]">
            <div className="flex items-end gap-0.5">
              {[35, 60, 85, 100].map((h, i) => (
                <div key={i} className="w-1 rounded-sm bg-[#06b6d4]" style={{ height: h / 100 * 13 }} />
              ))}
            </div>
            <span className="text-[8px] text-[#06b6d4] font-bold tracking-wider">{t('liveVideo.hd')}</span>
          </div>
        )}
      </div>

      {/* BOTTOM: name, tagline, wave */}
      <div className="absolute bottom-0 left-0 right-0 px-5 py-4">
        {isSpeaking && (
          <div className="mb-2">
            <WaveViz color={glowCol} />
          </div>
        )}
        <div className="flex items-center gap-2 mb-0.5">
          <span className="text-white font-bold text-base drop-shadow-lg">{name}</span>
          {isMatch && (
            <div className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-[rgba(6,182,212,0.2)] border border-[rgba(6,182,212,0.3)]">
              <svg className="w-2.5 h-2.5 text-[#06b6d4]" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="text-[9px] text-[#06b6d4] font-medium">{t('liveVideo.verified')}</span>
            </div>
          )}
        </div>
        {tagline && <p className="text-sm text-[#d1d5db] mb-2">{tagline}</p>}
        {interests && (
          <div className="flex flex-wrap gap-1.5">
            {interests.map(t => (
              <span
                key={t}
                className="px-2 py-0.5 rounded-full text-[10px] border"
                style={{
                  background: 'rgba(168,85,247,0.18)',
                  borderColor: 'rgba(168,85,247,0.3)',
                  color: '#c084fc',
                }}
              >
                {t}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export function LiveVideoChat() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { roomId } = useParams<{ roomId: string }>();
  const { user } = useAuth();
  const activePairId = roomId ? `${roomId}:active-pair` : undefined;

  const [timeLeft,       setTimeLeft]       = useState(ROUND_DURATION);
  const [isMuted,        setIsMuted]        = useState(false);
  const [isCameraOff,    setIsCameraOff]    = useState(false);
  const [isChatOpen,     setIsChatOpen]     = useState(false);
  const [inputText,      setInputText]      = useState('');
  const [activeSpeaker,  setActiveSpeaker]  = useState<'match' | 'user'>('match');
  const [hasLiked,       setHasLiked]       = useState(false);
  const [likeAnim,       setLikeAnim]       = useState(false);
  const [floatHearts,    setFloatHearts]    = useState<{ id: number; x: number }[]>([]);
  const [showSkip,       setShowSkip]       = useState(false);
  const [showReport,     setShowReport]     = useState(false);
  const [unread,         setUnread]         = useState(0);
  const [roundOver,      setRoundOver]      = useState(false);
  const [roundChoice,    setRoundChoice]    = useState<boolean | null>(null);
  const [msgToast,       setMsgToast]       = useState<string | null>(null);

  const chatEndRef = useRef<HTMLDivElement>(null);
  const inputRef   = useRef<HTMLInputElement>(null);
  const heartIdRef = useRef(0);
  const lastPairMessageSequenceRef = useRef(-1);
  const {
    localStream,
    remoteStream,
    status: webRtcStatus,
    error: webRtcError,
    isSocketConnected,
  } = useWebRtcCall({
    roomId,
    userId: user?.id,
    pairId: activePairId,
    isMuted,
    isCameraOff,
  });
  const {
    messages: pairMessages,
    isConnected: isPairChatConnected,
    sendPairMessage,
  } = usePairChat(roomId, activePairId, user?.id);
  const messages: Msg[] = pairMessages.map((message) => ({
    id: message.id,
    text: message.content,
    isMatch: message.senderUserId !== user?.id,
    isSystem: message.isSystem,
    time: new Date(message.createdAt).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    }),
  }));

  // ── Timer ────────────────────────────────────────────────────────────────
  useEffect(() => {
    if (timeLeft <= 0) { setRoundOver(true); return; }
    const t = setInterval(() => setTimeLeft(s => s - 1), 1000);
    return () => clearInterval(t);
  }, [timeLeft]);

  // ── Speaker simulation ───────────────────────────────────────────────────
  useEffect(() => {
    const t = setInterval(() => {
      setActiveSpeaker(p => (p === 'match' ? 'user' : 'match'));
    }, 3600);
    return () => clearInterval(t);
  }, []);

  // ── Chat auto-scroll ─────────────────────────────────────────────────────
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    const latest = pairMessages[pairMessages.length - 1];
    if (!latest || latest.sequence <= lastPairMessageSequenceRef.current) {
      return;
    }

    lastPairMessageSequenceRef.current = latest.sequence;
    if (latest.senderUserId !== user?.id && !isChatOpen) {
      setUnread((current) => current + 1);
      setMsgToast(latest.content);
      const timer = window.setTimeout(() => setMsgToast(null), 4500);
      return () => window.clearTimeout(timer);
    }
  }, [isChatOpen, pairMessages, user?.id]);

  // ── Computed ─────────────────────────────────────────────────────────────
  const mins      = Math.floor(timeLeft / 60);
  const secs      = timeLeft % 60;
  const timerStr  = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  const pct       = timeLeft / ROUND_DURATION;
  const isUrgent  = timeLeft <= 30;
  const isCritical = timeLeft <= 10;

  const timerColor =
    timeLeft <= 30  ? '#ec4899' :
    timeLeft <= 60  ? '#f59e0b' : '#06b6d4';
  const timerGlow =
    timeLeft <= 30  ? 'rgba(236,72,153,0.75)' :
    timeLeft <= 60  ? 'rgba(245,158,11,0.65)'  : 'rgba(6,182,212,0.55)';

  const hasRemoteVideo = Boolean(remoteStream?.getVideoTracks().length);
  const matchSpeaking = activeSpeaker === 'match' && hasRemoteVideo;
  const userSpeaking  = activeSpeaker === 'user' && !isMuted;
  const matchTagline = t(MATCH.taglineKey);
  const matchInterests = MATCH.interestKeys.map((key) => t(key));

  // ── Handlers ─────────────────────────────────────────────────────────────
  const handleSend = () => {
    const text = inputText.trim();
    if (!text) return;
    if (sendPairMessage(text)) {
      setInputText('');
      inputRef.current?.focus();
    }
  };

  const handleChat = () => {
    setIsChatOpen(p => { if (!p) setUnread(0); return !p; });
  };

  const handleLike = () => {
    if (hasLiked) return;
    setHasLiked(true);
    setLikeAnim(true);
    const ids = Array.from({ length: 4 }, (_, i) => {
      const id = heartIdRef.current++;
      return { id, x: 10 + i * 12 };
    });
    setFloatHearts(p => [...p, ...ids]);
    setTimeout(() => { setFloatHearts(p => p.filter(h => !ids.find(x => x.id === h.id))); }, 1400);
    setTimeout(() => setLikeAnim(false), 650);
  };

  const handleRoundChoice = (liked: boolean) => {
    setRoundChoice(liked);
    setTimeout(() => navigate(`/lobby/${roomId ?? '1'}`), 1800);
  };

  return (
    <div className="dark fixed inset-0 flex flex-col overflow-hidden" style={{ userSelect: 'none' }}>
      <style>{ANIM_STYLES}</style>

      {/* ── Cinematic Background ── */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse at 20% 50%, rgba(168,85,247,0.13) 0%, transparent 52%),
              radial-gradient(ellipse at 80% 50%, rgba(236,72,153,0.09) 0%, transparent 52%),
              radial-gradient(ellipse at 50% 5%,  rgba(6,182,212,0.07) 0%, transparent 40%),
              #050508
            `,
          }}
        />
        {/* Subtle grid */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(168,85,247,1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(168,85,247,1) 1px, transparent 1px)
            `,
            backgroundSize: '64px 64px',
          }}
        />
      </div>

      {/* Critical screen flash */}
      {isCritical && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            zIndex: 55,
            background: 'rgba(236,72,153,0.06)',
            animation: 'screenFlash 1s ease-in-out infinite',
          }}
        />
      )}

      {/* ══════════════════════════════════════════════════════════════════════
          TOP BAR
      ══════════════════════════════════════════════════════════════════════ */}
      <div className="relative z-30 flex-shrink-0">
        {/* Draining progress bar — very top edge */}
        <div className="w-full h-[3px] bg-[rgba(40,40,55,0.9)]">
          <div
            className="h-full transition-all duration-1000"
            style={{
              width: `${pct * 100}%`,
              background: `linear-gradient(90deg, ${timerColor}55, ${timerColor})`,
              boxShadow: `0 0 10px ${timerGlow}`,
            }}
          />
        </div>

        <div className="flex items-center justify-between px-4 sm:px-6 py-3 bg-[rgba(5,5,8,0.88)] backdrop-blur-2xl border-b border-[rgba(168,85,247,0.12)]">

          {/* LEFT: back + round progress */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => navigate(`/lobby/${roomId ?? '1'}`)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm text-[#9ca3af] bg-[rgba(30,30,50,0.6)] border border-[rgba(255,255,255,0.07)] hover:border-[rgba(168,85,247,0.35)] hover:text-[#f0f0f5] transition-all flex-shrink-0"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              <span className="hidden sm:inline">{t('liveVideo.lobby')}</span>
            </button>

            <div className="hidden sm:flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <div
                  className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border"
                  style={{
                    background: 'rgba(168,85,247,0.15)',
                    borderColor: 'rgba(168,85,247,0.35)',
                    color: '#c084fc',
                  }}
                >
                  {t('liveVideo.roundProgress', { current: CURRENT_ROUND, total: TOTAL_ROUNDS })}
                </div>
                <div className="flex gap-1">
                  {Array.from({ length: TOTAL_ROUNDS }).map((_, i) => (
                    <div
                      key={i}
                      className="rounded-full transition-all"
                      style={{
                        width: i === CURRENT_ROUND - 1 ? 20 : 8,
                        height: 8,
                        background:
                          i < CURRENT_ROUND
                            ? 'linear-gradient(90deg, #a855f7, #ec4899)'
                            : 'rgba(50,50,70,0.8)',
                        boxShadow:
                          i === CURRENT_ROUND - 1
                            ? '0 0 10px rgba(168,85,247,0.7)'
                            : 'none',
                      }}
                    />
                  ))}
                </div>
              </div>
              <span className="text-[10px] text-[#6b7280] pl-0.5">{t('dashboard.rooms.fridayNightVibes')}</span>
            </div>
          </div>

          {/* CENTER: Big countdown */}
          <div className="flex flex-col items-center">
            <div
              className="text-4xl sm:text-5xl font-bold tabular-nums tracking-tighter leading-none"
              style={{
                color: timerColor,
                textShadow: `0 0 22px ${timerGlow}, 0 0 50px ${timerGlow}`,
                animation: isUrgent ? 'urgentPulse 0.9s ease-in-out infinite' : 'none',
              }}
            >
              {timerStr}
            </div>
            <div
              className="text-[10px] tracking-[0.18em] uppercase mt-0.5"
              style={{ color: isUrgent ? timerColor : '#6b7280' }}
            >
              {isUrgent ? t('liveVideo.hurryUp') : t('liveVideo.remaining')}
            </div>
          </div>

          {/* RIGHT: match mini-card */}
          <div className="flex items-center gap-3 min-w-0 justify-end">
            <div className="hidden sm:flex items-center gap-2.5">
              <div className="flex flex-col items-end">
                <span className="text-sm font-medium text-[#f0f0f5]">
                  {MATCH.name}, {MATCH.age}
                </span>
                <span className="text-[10px] text-[#9ca3af]">{t('liveVideo.match.miniTagline')}</span>
              </div>
              <div
                className="w-9 h-9 rounded-full overflow-hidden border-2 flex-shrink-0"
                style={{
                  borderColor: '#06b6d4',
                  boxShadow: '0 0 12px rgba(6,182,212,0.4)',
                }}
              >
                <img src={MATCH.videoSrc} alt={MATCH.name} className="w-full h-full object-cover" />
              </div>
            </div>
            <button className="p-2 rounded-lg bg-[rgba(30,30,50,0.6)] border border-[rgba(255,255,255,0.07)] text-[#9ca3af] hover:text-[#f0f0f5] hover:border-[rgba(168,85,247,0.3)] transition-all">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════════════════
          MAIN CONTENT — Videos + Chat
      ══════════════════════════════════════════════════════════════════════ */}
      <div className="relative z-10 flex-1 overflow-hidden flex">

        {/* Video split */}
        <div className="relative flex-1 flex gap-3 p-3 sm:gap-4 sm:p-4">
          <div className="absolute left-1/2 top-6 z-20 -translate-x-1/2">
            <div className="flex items-center gap-2 rounded-full border border-[rgba(168,85,247,0.28)] bg-[rgba(5,5,8,0.76)] px-3 py-1.5 text-xs text-[#d1d5db] backdrop-blur-xl">
              <span
                className="h-2 w-2 rounded-full"
                style={{
                  backgroundColor:
                    webRtcStatus === 'connected'
                      ? '#06b6d4'
                      : webRtcStatus === 'error'
                      ? '#ef4444'
                      : isSocketConnected
                      ? '#a855f7'
                      : '#6b7280',
                  boxShadow:
                    webRtcStatus === 'connected'
                      ? '0 0 10px rgba(6,182,212,0.8)'
                      : isSocketConnected
                      ? '0 0 10px rgba(168,85,247,0.7)'
                      : 'none',
                }}
              />
              <span>
                {webRtcError ??
                  (webRtcStatus === 'requesting-media'
                    ? t('liveVideo.status.startingCamera')
                    : webRtcStatus === 'connected'
                    ? t('liveVideo.status.videoConnected')
                    : isSocketConnected
                    ? t('liveVideo.status.waitingForMatchVideo')
                    : t('liveVideo.status.connectingSignal'))}
              </span>
            </div>
          </div>

          {/* Match feed */}
          <VideoPanel
            src={MATCH.videoSrc}
            stream={remoteStream}
            name={`${MATCH.name}, ${MATCH.age}`}
            tagline={matchTagline}
            interests={matchInterests}
            badge={t('liveVideo.yourMatch')}
            badgeColor="#06b6d4"
            isSpeaking={matchSpeaking}
            isCameraOff={!hasRemoteVideo}
            isMatch={true}
          />

          {/* Self feed */}
          <VideoPanel
            src={USER.videoSrc}
            stream={localStream}
            name={USER.name}
            badge={t('liveVideo.you')}
            badgeColor="#a855f7"
            isSpeaking={userSpeaking}
            isMuted={isMuted}
            isCameraOff={isCameraOff}
            isMatch={false}
            isSelf
          />
        </div>

        {/* ── Chat panel (slide from right) ── */}
        <div
          className="absolute top-0 right-0 bottom-0 flex flex-col"
          style={{
            width: 320,
            transform: isChatOpen ? 'translateX(0)' : 'translateX(104%)',
            transition: 'transform 0.38s cubic-bezier(0.4, 0, 0.2, 1)',
            zIndex: 20,
          }}
        >
          <div className="flex-1 flex flex-col m-3 rounded-2xl border border-[rgba(168,85,247,0.28)] bg-[rgba(7,7,14,0.94)] backdrop-blur-2xl overflow-hidden shadow-[0_0_40px_rgba(168,85,247,0.15)]">
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-[rgba(168,85,247,0.15)]">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#ec4899] animate-pulse" />
                <span className="text-sm font-semibold text-[#f0f0f5]">{t('liveVideo.chat.title')}</span>
                <span className="text-xs text-[#6b7280]">{t('liveVideo.chat.with', { name: MATCH.name })}</span>
                <span className={`text-[10px] ${isPairChatConnected ? 'text-[#06b6d4]' : 'text-[#6b7280]'}`}>
                  {isPairChatConnected ? t('liveVideo.chat.live') : t('liveVideo.chat.connecting')}
                </span>
              </div>
              <button
                onClick={() => setIsChatOpen(false)}
                aria-label={t('liveVideo.chat.close')}
                className="p-1.5 rounded-lg text-[#9ca3af] hover:text-[#f0f0f5] hover:bg-[rgba(255,255,255,0.06)] transition-all"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-3 space-y-3">
              {messages.length === 0 && (
                <div className="flex h-full items-center justify-center text-center text-sm text-[#6b7280]">
                  {t('liveVideo.chat.empty')}
                </div>
              )}
              {messages.map(msg => (
                msg.isSystem ? (
                  <div key={msg.id} className="flex justify-center my-2">
                    <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[rgba(168,85,247,0.1)] border border-[rgba(168,85,247,0.15)]">
                      <span className="w-1 h-1 rounded-full bg-[#a855f7] animate-pulse" />
                      <span className="text-[10px] text-[#a855f7] font-medium">{msg.text}</span>
                    </div>
                  </div>
                ) : (
                  <div
                    key={msg.id}
                    className={`flex gap-2 ${!msg.isMatch ? 'flex-row-reverse' : ''}`}
                  >
                    {msg.isMatch && (
                      <div className="w-7 h-7 rounded-full overflow-hidden border border-[rgba(6,182,212,0.4)] flex-shrink-0 self-end">
                        <img src={MATCH.videoSrc} alt={MATCH.name} className="w-full h-full object-cover" />
                      </div>
                    )}
                    <div className={`flex flex-col gap-0.5 max-w-[80%] ${!msg.isMatch ? 'items-end' : ''}`}>
                      <div
                        className="px-3 py-2 text-sm"
                        style={
                          msg.isMatch
                            ? {
                                background: 'rgba(28,28,48,0.9)',
                                border: '1px solid rgba(168,85,247,0.18)',
                                color: '#f0f0f5',
                                borderRadius: '16px 16px 16px 4px',
                              }
                            : {
                                background: 'linear-gradient(135deg, #a855f7, #ec4899)',
                                color: '#fff',
                                borderRadius: '16px 16px 4px 16px',
                                boxShadow: '0 0 14px rgba(168,85,247,0.35)',
                              }
                        }
                      >
                        {msg.text}
                      </div>
                      <span className="text-[9px] text-[#6b7280] px-1">{msg.time}</span>
                    </div>
                  </div>
                )
              ))}
              <div ref={chatEndRef} />
            </div>

            {/* Input */}
            <div className="p-3 border-t border-[rgba(168,85,247,0.15)]">
              <div className="flex items-center gap-2 px-3 py-2 rounded-xl border border-[rgba(168,85,247,0.2)] bg-[rgba(12,12,22,0.7)] focus-within:border-[rgba(168,85,247,0.45)] transition-all">
                <input
                  ref={inputRef}
                  type="text"
                  value={inputText}
                  onChange={e => setInputText(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleSend()}
                  placeholder={t('liveVideo.chat.placeholder')}
                  disabled={!isPairChatConnected}
                  className="flex-1 bg-transparent text-sm text-[#f0f0f5] placeholder-[#6b7280] outline-none"
                />
                <button
                  onClick={handleSend}
                  disabled={!inputText.trim() || !isPairChatConnected}
                  aria-label={t('liveVideo.chat.send')}
                  className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 transition-all"
                  style={{
                    background: inputText.trim() && isPairChatConnected
                      ? 'linear-gradient(135deg, #a855f7, #ec4899)'
                      : 'rgba(40,40,60,0.5)',
                    boxShadow: inputText.trim() && isPairChatConnected ? '0 0 12px rgba(168,85,247,0.4)' : 'none',
                  }}
                >
                  <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════════════════
          BOTTOM CONTROLS
      ══════════════════════════════════════════════════════════════════════ */}
      <div className="relative z-30 flex-shrink-0 bg-[rgba(5,5,8,0.9)] backdrop-blur-2xl border-t border-[rgba(168,85,247,0.1)]">
        <div className="flex items-center justify-between px-4 sm:px-8 py-3 max-w-4xl mx-auto gap-3">

          {/* ── Left group ── */}
          <div className="flex items-center gap-2 sm:gap-3">

            {/* Mute */}
            <ControlBtn
              label={isMuted ? t('liveVideo.controls.unmute') : t('liveVideo.controls.mic')}
              active={isMuted}
              activeColor="rgba(239,68,68,0.22)"
              activeBorder="rgba(239,68,68,0.55)"
              activeGlow="rgba(239,68,68,0.35)"
              onClick={() => setIsMuted(p => !p)}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                style={{ color: isMuted ? '#ef4444' : '#f0f0f5' }}>
                {isMuted ? (
                  <>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
                  </>
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                )}
              </svg>
            </ControlBtn>

            {/* Camera */}
            <ControlBtn
              label={isCameraOff ? t('liveVideo.controls.camOff') : t('liveVideo.controls.camera')}
              active={isCameraOff}
              activeColor="rgba(239,68,68,0.22)"
              activeBorder="rgba(239,68,68,0.55)"
              activeGlow="rgba(239,68,68,0.35)"
              onClick={() => setIsCameraOff(p => !p)}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                style={{ color: isCameraOff ? '#ef4444' : '#f0f0f5' }}>
                {isCameraOff ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.069A1 1 0 0121 8.871v6.258a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2zM3 3l18 18" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.069A1 1 0 0121 8.871v6.258a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                )}
              </svg>
            </ControlBtn>

            {/* Chat */}
            <div className="relative">
              <ControlBtn
                label={t('liveVideo.controls.chat')}
                active={isChatOpen}
                activeColor="rgba(168,85,247,0.2)"
                activeBorder="rgba(168,85,247,0.5)"
                activeGlow="rgba(168,85,247,0.3)"
                onClick={handleChat}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                  style={{ color: isChatOpen ? '#a855f7' : '#f0f0f5' }}>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </ControlBtn>
              {unread > 0 && (
                <div
                  className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#ec4899] flex items-center justify-center border-2 border-[#050508]"
                  style={{ boxShadow: '0 0 10px rgba(236,72,153,0.7)' }}
                >
                  <span className="text-[9px] font-bold text-white">{unread}</span>
                </div>
              )}
            </div>
          </div>

          {/* ── Center: Like ── */}
          <div className="relative flex flex-col items-center">
            {/* Floating hearts */}
            {floatHearts.map(h => (
              <div
                key={h.id}
                className="absolute pointer-events-none text-xl"
                style={{
                  bottom: '100%',
                  left: h.x,
                  animation: 'floatHeart 1.3s ease-out forwards',
                }}
              >
                💜
              </div>
            ))}
            <button
              onClick={handleLike}
              className="flex flex-col items-center gap-1 group"
            >
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center transition-all"
                style={
                  hasLiked
                    ? {
                        background: 'linear-gradient(135deg, rgba(168,85,247,0.3), rgba(236,72,153,0.35))',
                        border: '1.5px solid rgba(236,72,153,0.65)',
                        boxShadow: '0 0 28px rgba(236,72,153,0.5), 0 0 55px rgba(168,85,247,0.2)',
                        animation: likeAnim ? 'heartBeat 0.65s ease-in-out' : 'none',
                      }
                    : {
                        background: 'rgba(28,28,48,0.85)',
                        border: '1px solid rgba(255,255,255,0.1)',
                      }
                }
              >
                <svg
                  className="w-6 h-6 transition-transform group-hover:scale-110"
                  fill={hasLiked ? 'url(#hg)' : 'none'}
                  stroke={hasLiked ? 'none' : '#f0f0f5'}
                  viewBox="0 0 24 24"
                >
                  <defs>
                    <linearGradient id="hg" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#a855f7" />
                      <stop offset="100%" stopColor="#ec4899" />
                    </linearGradient>
                  </defs>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <span className="text-[10px]" style={{ color: hasLiked ? '#ec4899' : '#9ca3af' }}>
                {hasLiked ? t('liveVideo.controls.liked') : t('liveVideo.controls.like')}
              </span>
            </button>
          </div>

          {/* ── Right group ── */}
          <div className="flex items-center gap-2 sm:gap-3">

            {/* Report */}
            <ControlBtn
              label={t('liveVideo.controls.report')}
              active={false}
              activeColor=""
              activeBorder=""
              activeGlow=""
              hoverDanger
              onClick={() => setShowReport(true)}
            >
              <svg className="w-5 h-5 text-[#f0f0f5]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.618 5.984A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016zM12 9v2m0 4h.01" />
              </svg>
            </ControlBtn>

            {/* Skip match */}
            <button
              onClick={() => setShowSkip(true)}
              className="group flex flex-col items-center gap-1"
            >
              <div
                className="h-12 px-4 sm:px-5 rounded-full flex items-center gap-2 transition-all bg-[rgba(28,28,48,0.85)] border border-[rgba(255,255,255,0.1)] hover:border-[rgba(168,85,247,0.45)] hover:bg-[rgba(168,85,247,0.12)] hover:shadow-[0_0_22px_rgba(168,85,247,0.22)]"
              >
                <span className="text-sm font-medium text-[#d1d5db] group-hover:text-[#c084fc] transition-colors whitespace-nowrap">
                  {t('liveVideo.controls.skipMatch')}
                </span>
                <svg className="w-4 h-4 text-[#9ca3af] group-hover:text-[#a855f7] transition-colors flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
                </svg>
              </div>
              <span className="text-[10px] text-[#6b7280]">{t('liveVideo.controls.nextMatch')}</span>
            </button>
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════════════════
          NEW MESSAGE TOAST
      ══════════════════════════════════════════════════════════════════════ */}
      {msgToast && !isChatOpen && (
        <button
          onClick={handleChat}
          className="fixed bottom-24 right-4 z-50 flex items-center gap-3 px-4 py-3 rounded-xl border border-[rgba(168,85,247,0.35)] bg-[rgba(12,12,22,0.95)] backdrop-blur-2xl max-w-xs text-left"
          style={{
            boxShadow: '0 0 25px rgba(168,85,247,0.25)',
            animation: 'slideInRight 0.4s ease-out',
          }}
        >
          <div className="w-8 h-8 rounded-full overflow-hidden border border-[rgba(6,182,212,0.4)] flex-shrink-0">
            <img src={MATCH.videoSrc} alt={MATCH.name} className="w-full h-full object-cover" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-xs font-medium text-[#a855f7] mb-0.5">{MATCH.name}</div>
            <div className="text-xs text-[#d1d5db] truncate">{msgToast}</div>
          </div>
          <svg className="w-4 h-4 text-[#9ca3af] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      )}

      {/* ══════════════════════════════════════════════════════════════════════
          SKIP CONFIRM MODAL
      ══════════════════════════════════════════════════════════════════════ */}
      {showSkip && (
        <div className="fixed inset-0 flex items-center justify-center" style={{ zIndex: 60 }}>
          <div
            className="absolute inset-0 bg-black/55 backdrop-blur-sm"
            onClick={() => setShowSkip(false)}
          />
          <div
            className="relative w-80 rounded-2xl p-6 border border-[rgba(168,85,247,0.3)] bg-[rgba(10,10,18,0.97)] backdrop-blur-2xl text-center"
            style={{
              boxShadow: '0 0 50px rgba(168,85,247,0.2)',
              animation: 'fadeInUp 0.3s ease-out',
            }}
          >
            <div
              className="w-16 h-16 rounded-full overflow-hidden border-2 border-[rgba(168,85,247,0.5)] mx-auto mb-4"
              style={{ boxShadow: '0 0 25px rgba(168,85,247,0.35)' }}
            >
              <img src={MATCH.videoSrc} alt={MATCH.name} className="w-full h-full object-cover" />
            </div>
            <h3 className="text-lg font-bold text-[#f0f0f5] mb-1">{t('liveVideo.modals.skipTitle', { name: MATCH.name })}</h3>
            <p className="text-sm text-[#9ca3af] mb-6">
              {t('liveVideo.modals.skipBody')}
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowSkip(false)}
                className="flex-1 py-2.5 rounded-xl text-sm font-medium text-[#9ca3af] bg-[rgba(28,28,48,0.7)] border border-[rgba(255,255,255,0.1)] hover:border-[rgba(168,85,247,0.3)] transition-all"
              >
                {t('liveVideo.modals.stay')}
              </button>
              <button
                onClick={() => { setShowSkip(false); navigate(`/lobby/${roomId ?? '1'}`); }}
                className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white transition-all"
                style={{
                  background: 'linear-gradient(135deg, #a855f7, #ec4899)',
                  boxShadow: '0 0 22px rgba(168,85,247,0.45)',
                }}
              >
                {t('liveVideo.modals.skip')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════════════════════════════
          REPORT MODAL
      ══════════════════════════════════════════════════════════════════════ */}
      {showReport && (
        <div className="fixed inset-0 flex items-end sm:items-center justify-center" style={{ zIndex: 60 }}>
          <div
            className="absolute inset-0 bg-black/55 backdrop-blur-sm"
            onClick={() => setShowReport(false)}
          />
          <div
            className="relative w-full sm:w-96 rounded-t-2xl sm:rounded-2xl px-5 pt-5 pb-6 border border-[rgba(239,68,68,0.2)] bg-[rgba(10,10,18,0.97)] backdrop-blur-2xl"
            style={{
              boxShadow: '0 0 50px rgba(239,68,68,0.14)',
              animation: 'fadeInUp 0.32s ease-out',
            }}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-[rgba(239,68,68,0.15)] border border-[rgba(239,68,68,0.3)] flex items-center justify-center">
                  <svg className="w-4 h-4 text-[#ef4444]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.618 5.984A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016zM12 9v2m0 4h.01" />
                  </svg>
                </div>
                <h3 className="text-base font-bold text-[#f0f0f5]">{t('liveVideo.modals.reportTitle', { name: MATCH.name })}</h3>
              </div>
              <button
                onClick={() => setShowReport(false)}
                className="p-1.5 rounded-lg text-[#9ca3af] hover:text-[#f0f0f5] hover:bg-[rgba(255,255,255,0.06)] transition-all"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <p className="text-xs text-[#9ca3af] mb-3">{t('liveVideo.modals.selectReason')}</p>
            <div className="space-y-2 mb-5">
              {[
                { label: t('liveVideo.reportReasons.inappropriate'), emoji: '🚫' },
                { label: t('liveVideo.reportReasons.harassment'), emoji: '⚠️' },
                { label: t('liveVideo.reportReasons.spam'), emoji: '📵' },
                { label: t('liveVideo.reportReasons.fake'), emoji: '🎭' },
                { label: t('liveVideo.reportReasons.other'), emoji: '📝' },
              ].map(opt => (
                <button
                  key={opt.label}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-[#d1d5db] text-left bg-[rgba(28,28,48,0.55)] border border-[rgba(255,255,255,0.07)] hover:border-[rgba(239,68,68,0.35)] hover:bg-[rgba(239,68,68,0.08)] transition-all"
                >
                  <span>{opt.emoji}</span>
                  {opt.label}
                </button>
              ))}
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setShowReport(false)}
                className="flex-1 py-2.5 rounded-xl text-sm font-medium text-[#9ca3af] bg-[rgba(28,28,48,0.7)] border border-[rgba(255,255,255,0.1)] hover:border-[rgba(168,85,247,0.3)] transition-all"
              >
                {t('liveVideo.modals.cancel')}
              </button>
              <button
                onClick={() => setShowReport(false)}
                className="flex-1 py-2.5 rounded-xl text-sm font-medium text-white bg-[rgba(239,68,68,0.18)] border border-[rgba(239,68,68,0.45)] hover:bg-[rgba(239,68,68,0.3)] transition-all"
              >
                {t('liveVideo.modals.submitReport')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════════════════════════════
          ROUND OVER OVERLAY
      ══════════════════════════════════════════════════════════════════════ */}
      {roundOver && (
        <div className="fixed inset-0 flex items-center justify-center" style={{ zIndex: 70 }}>
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(168,85,247,0.18) 0%, rgba(5,5,8,0.97) 68%)',
              backdropFilter: 'blur(24px)',
            }}
          />
          <div
            className="relative flex flex-col items-center gap-6 px-6"
            style={{ animation: 'fadeInUp 0.5s ease-out' }}
          >
            {/* Avatar ring */}
            <div className="relative">
              <div
                className="w-36 h-36 rounded-full overflow-hidden border-4 border-[#a855f7]"
                style={{ boxShadow: '0 0 50px rgba(168,85,247,0.65), 0 0 100px rgba(168,85,247,0.28)' }}
              >
                <img src={MATCH.videoSrc} alt={MATCH.name} className="w-full h-full object-cover" />
              </div>
              <div
                className="absolute -top-2 -right-2 w-10 h-10 rounded-full bg-gradient-to-br from-[#a855f7] to-[#ec4899] flex items-center justify-center text-lg"
                style={{ boxShadow: '0 0 18px rgba(168,85,247,0.7)' }}
              >
                ⏰
              </div>
            </div>

            <div className="text-center">
              <h2 className="text-3xl font-bold text-white mb-1">{t('liveVideo.modals.roundComplete', { round: CURRENT_ROUND })}</h2>
              <p className="text-[#9ca3af]">
                {t('liveVideo.modals.youChattedWith')}{' '}
                <span className="text-[#c084fc] font-medium">{MATCH.name}</span>
              </p>
            </div>

            {roundChoice === null ? (
              <>
                <p className="text-base text-[#d1d5db]">{t('liveVideo.modals.connectionQuestion')}</p>
                <div className="flex gap-5">
                  <button
                    onClick={() => handleRoundChoice(false)}
                    className="flex flex-col items-center gap-2 px-8 py-5 rounded-2xl transition-all bg-[rgba(28,28,48,0.9)] border border-[rgba(255,255,255,0.1)] hover:border-[rgba(255,255,255,0.3)] hover:scale-105"
                  >
                    <span className="text-4xl">👋</span>
                    <span className="text-sm font-semibold text-[#9ca3af]">{t('liveVideo.modals.pass')}</span>
                  </button>
                  <button
                    onClick={() => handleRoundChoice(true)}
                    className="flex flex-col items-center gap-2 px-8 py-5 rounded-2xl transition-all hover:scale-105"
                    style={{
                      background: 'linear-gradient(135deg, rgba(168,85,247,0.28), rgba(236,72,153,0.28))',
                      border: '1.5px solid rgba(236,72,153,0.55)',
                      boxShadow: '0 0 35px rgba(236,72,153,0.3)',
                    }}
                  >
                    <span className="text-4xl">💜</span>
                    <span className="text-sm font-semibold text-[#ec4899]">{t('liveVideo.modals.like')}</span>
                  </button>
                </div>
              </>
            ) : (
              <div className="flex flex-col items-center gap-3">
                {roundChoice ? (
                  <>
                    <div className="text-5xl">💜</div>
                    <p className="text-lg font-semibold text-[#ec4899]">{t('liveVideo.modals.likedName', { name: MATCH.name })}</p>
                    <p className="text-sm text-[#9ca3af]">
                      {t('liveVideo.modals.matchAfterSession')}
                    </p>
                  </>
                ) : (
                  <>
                    <div className="text-5xl">👋</div>
                    <p className="text-base font-medium text-[#9ca3af]">{t('liveVideo.modals.movingToNext')}</p>
                  </>
                )}
                <div className="mt-1 flex gap-2">
                  {[0, 0.2, 0.4].map(d => (
                    <div
                      key={d}
                      className="w-2 h-2 rounded-full bg-[#a855f7] animate-bounce"
                      style={{ animationDelay: `${d}s` }}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Control Button ───────────────────────────────────────────────────────────
function ControlBtn({
  children,
  label,
  active,
  activeColor,
  activeBorder,
  activeGlow,
  hoverDanger,
  onClick,
}: {
  children: React.ReactNode;
  label: string;
  active: boolean;
  activeColor: string;
  activeBorder: string;
  activeGlow: string;
  hoverDanger?: boolean;
  onClick: () => void;
}) {
  return (
    <button onClick={onClick} className="group flex flex-col items-center gap-1">
      <div
        className="w-12 h-12 rounded-full flex items-center justify-center transition-all"
        style={
          active
            ? {
                background: activeColor,
                border: `1px solid ${activeBorder}`,
                boxShadow: `0 0 16px ${activeGlow}`,
              }
            : {
                background: 'rgba(28,28,48,0.85)',
                border: '1px solid rgba(255,255,255,0.09)',
              }
        }
      >
        <div
          className="transition-all"
          style={{
            filter: hoverDanger ? undefined : undefined,
          }}
        >
          {children}
        </div>
      </div>
      <span
        className="text-[10px] transition-colors"
        style={{ color: active ? (activeBorder.includes('239') ? '#ef4444' : '#a855f7') : '#9ca3af' }}
      >
        {label}
      </span>
    </button>
  );
}
