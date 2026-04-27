import { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, useParams } from 'react-router';
import { TopNav } from './TopNav';
import { useAuth } from '../auth';
import { useRoomChat } from '../websocket';

// ─── Types ────────────────────────────────────────────────────────────────────

interface Participant {
  id: number;
  name: string;
  avatar: string;
  isReady: boolean;
  isHost: boolean;
  isCurrentUser?: boolean;
}

interface ChatMessage {
  id: number | string;
  senderId: number | string;
  senderName: string;
  senderAvatar: string;
  text: string;
  timestamp: string;
  isCurrentUser?: boolean;
  isSystem?: boolean;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────

const ROOM_DATA: Record<string, { titleKey: string; inviteCode: string }> = {
  '1': { titleKey: 'dashboard.rooms.fridayNightVibes', inviteCode: 'FRNV-2847' },
  '2': { titleKey: 'dashboard.rooms.coffeeLoversMeetup', inviteCode: 'CFFV-5521' },
  '3': { titleKey: 'dashboard.rooms.techAndTalk', inviteCode: 'TECH-9034' },
  default: { titleKey: 'lobby.defaultRoom', inviteCode: 'SPDT-1337' },
};

const INITIAL_PARTICIPANTS: Participant[] = [
  {
    id: 1,
    name: 'Sarah M.',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    isReady: true,
    isHost: true,
    isCurrentUser: true,
  },
  {
    id: 2,
    name: 'Alex J.',
    avatar: 'https://images.unsplash.com/photo-1722270608841-35d7372a2e85?w=100&h=100&fit=crop',
    isReady: true,
    isHost: false,
  },
  {
    id: 3,
    name: 'Jordan K.',
    avatar: 'https://images.unsplash.com/photo-1649433658557-54cf58577c68?w=100&h=100&fit=crop',
    isReady: false,
    isHost: false,
  },
  {
    id: 4,
    name: 'Riley T.',
    avatar: 'https://images.unsplash.com/photo-1630939687530-241d630735df?w=100&h=100&fit=crop',
    isReady: true,
    isHost: false,
  },
  {
    id: 5,
    name: 'Morgan L.',
    avatar: 'https://images.unsplash.com/photo-1611095006856-19f5ffdca7f1?w=100&h=100&fit=crop',
    isReady: false,
    isHost: false,
  },
  {
    id: 6,
    name: 'Casey B.',
    avatar: 'https://images.unsplash.com/photo-1689600944138-da3b150d9cb8?w=100&h=100&fit=crop',
    isReady: true,
    isHost: false,
  },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

function CountdownTimer({ totalSeconds }: { totalSeconds: number }) {
  const { t } = useTranslation();
  const [secondsLeft, setSecondsLeft] = useState(totalSeconds);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setInterval(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearInterval(timer);
  }, [secondsLeft]);

  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  const pct = (secondsLeft / totalSeconds) * 100;

  const isUrgent = secondsLeft <= 30;
  const isMidway = secondsLeft <= 120;

  const ringColor = isUrgent
    ? '#ec4899'
    : isMidway
    ? '#a855f7'
    : '#06b6d4';

  const glowColor = isUrgent
    ? 'rgba(236,72,153,0.6)'
    : isMidway
    ? 'rgba(168,85,247,0.6)'
    : 'rgba(6,182,212,0.6)';

  const circumference = 2 * Math.PI * 22;
  const strokeDash = (pct / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-1">
      <div className="relative w-20 h-20">
        {/* Background ring */}
        <svg className="w-20 h-20 -rotate-90" viewBox="0 0 52 52">
          <circle
            cx="26"
            cy="26"
            r="22"
            fill="none"
            stroke="rgba(40,40,50,0.8)"
            strokeWidth="4"
          />
          <circle
            cx="26"
            cy="26"
            r="22"
            fill="none"
            stroke={ringColor}
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray={`${strokeDash} ${circumference}`}
            style={{
              filter: `drop-shadow(0 0 6px ${glowColor})`,
              transition: 'stroke-dasharray 1s linear, stroke 0.5s',
            }}
          />
        </svg>
        {/* Timer digits */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center"
          style={{ color: ringColor }}
        >
          <span
            className="text-lg font-bold tabular-nums leading-none"
            style={{ textShadow: `0 0 12px ${glowColor}` }}
          >
            {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
          </span>
        </div>
      </div>
      <span className="text-xs text-[#9ca3af] tracking-wide">{t('lobby.startsIn')}</span>
    </div>
  );
}

function ParticipantRow({ participant }: { participant: Participant }) {
  const { t } = useTranslation();

  return (
    <div
      className={`flex items-center gap-3 p-3 rounded-xl transition-all border ${
        participant.isCurrentUser
          ? 'bg-[rgba(168,85,247,0.08)] border-[rgba(168,85,247,0.3)]'
          : 'bg-[rgba(20,20,30,0.3)] border-transparent hover:border-[rgba(168,85,247,0.2)] hover:bg-[rgba(20,20,30,0.5)]'
      }`}
    >
      {/* Avatar */}
      <div className="relative flex-shrink-0">
        <div
          className="w-11 h-11 rounded-full overflow-hidden border-2"
          style={{
            borderColor: participant.isHost
              ? '#a855f7'
              : participant.isReady
              ? '#06b6d4'
              : 'rgba(100,100,120,0.4)',
            boxShadow: participant.isHost
              ? '0 0 12px rgba(168,85,247,0.5)'
              : participant.isReady
              ? '0 0 10px rgba(6,182,212,0.4)'
              : 'none',
          }}
        >
          <img
            src={participant.avatar}
            alt={participant.name}
            className="w-full h-full object-cover"
          />
        </div>
        {/* Ready dot */}
        <span
          className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-[#0a0a0f]"
          style={{
            backgroundColor: participant.isReady ? '#06b6d4' : '#4b5563',
            boxShadow: participant.isReady
              ? '0 0 8px rgba(6,182,212,0.8)'
              : 'none',
          }}
        />
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="font-medium text-sm text-[#f0f0f5] truncate">
            {participant.name}
          </span>
          {participant.isHost && (
            <span className="flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-[rgba(168,85,247,0.2)] border border-[rgba(168,85,247,0.3)]">
              <svg className="w-3 h-3 text-[#a855f7]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M5 16L3 5l5.5 5L12 4l3.5 6L21 5l-2 11H5zm2.7-2h8.6l1-5.4-3.2 2.9L12 7.4l-2.1 4.1-3.2-2.9 1 5.4z" />
              </svg>
              <span className="text-[10px] text-[#a855f7] font-medium">{t('lobby.host')}</span>
            </span>
          )}
          {participant.isCurrentUser && (
            <span className="text-[10px] text-[#9ca3af]">({t('lobby.you')})</span>
          )}
        </div>
        <div className="flex items-center gap-1.5 mt-0.5">
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{
              backgroundColor: participant.isReady ? '#06b6d4' : '#4b5563',
              boxShadow: participant.isReady ? '0 0 5px rgba(6,182,212,0.8)' : 'none',
            }}
          />
          <span
            className="text-xs"
            style={{ color: participant.isReady ? '#06b6d4' : '#6b7280' }}
          >
            {participant.isReady ? t('lobby.ready') : t('lobby.waiting')}
          </span>
        </div>
      </div>

      {/* Ready badge */}
      {participant.isReady && (
        <div className="flex-shrink-0">
          <div className="w-7 h-7 rounded-full bg-[rgba(6,182,212,0.15)] border border-[rgba(6,182,212,0.3)] flex items-center justify-center">
            <svg className="w-3.5 h-3.5 text-[#06b6d4]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>
      )}
    </div>
  );
}

function MessageBubble({ msg }: { msg: ChatMessage }) {
  if (msg.isSystem) {
    return (
      <div className="flex justify-center my-3">
        <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-[rgba(168,85,247,0.1)] border border-[rgba(168,85,247,0.2)]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#a855f7] animate-pulse" />
          <span className="text-xs text-[#a855f7]">{msg.text}</span>
        </div>
      </div>
    );
  }

  if (msg.isCurrentUser) {
    return (
      <div className="flex justify-end gap-2.5 group">
        <div className="flex flex-col items-end gap-1 max-w-[75%]">
          <div className="flex items-center gap-2">
            <span className="text-xs text-[#9ca3af]">{msg.timestamp}</span>
            <span className="text-xs text-[#a855f7] font-medium">{msg.senderName}</span>
          </div>
          <div
            className="px-4 py-2.5 rounded-2xl rounded-tr-sm text-sm text-white"
            style={{
              background: 'linear-gradient(135deg, #a855f7, #ec4899)',
              boxShadow: '0 0 20px rgba(168,85,247,0.35)',
            }}
          >
            {msg.text}
          </div>
        </div>
        <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-[#a855f7] flex-shrink-0 self-end">
          <img src={msg.senderAvatar} alt={msg.senderName} className="w-full h-full object-cover" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex gap-2.5 group">
      <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-[rgba(168,85,247,0.3)] flex-shrink-0 self-end">
        <img src={msg.senderAvatar} alt={msg.senderName} className="w-full h-full object-cover" />
      </div>
      <div className="flex flex-col items-start gap-1 max-w-[75%]">
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-[#d1d5db]">{msg.senderName}</span>
          <span className="text-xs text-[#9ca3af]">{msg.timestamp}</span>
        </div>
        <div className="px-4 py-2.5 rounded-2xl rounded-tl-sm text-sm text-[#f0f0f5] bg-[rgba(30,30,45,0.7)] border border-[rgba(168,85,247,0.15)]">
          {msg.text}
        </div>
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export function RoomLobby() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { roomId } = useParams<{ roomId: string }>();
  const { user } = useAuth();

  const room = ROOM_DATA[roomId ?? 'default'] ?? ROOM_DATA['default'];
  const [participants, setParticipants] = useState<Participant[]>(INITIAL_PARTICIPANTS);
  const [inputText, setInputText] = useState('');
  const [codeCopied, setCodeCopied] = useState(false);
  const [isReady, setIsReady] = useState(true);
  const [showStartPulse, setShowStartPulse] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { messages: realtimeMessages, isConnected: isChatConnected, sendRoomMessage } = useRoomChat(roomId, user?.id);
  const currentUserName = user?.profile?.nickname ?? user?.email ?? t('liveVideo.you');
  const messages: ChatMessage[] = realtimeMessages.map((message) => {
    const isCurrentUser = message.senderUserId === user?.id;
    const timestamp = new Date(message.createdAt).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });

    if (message.isSystem) {
      return {
        id: message.id,
        senderId: 'system',
        senderName: t('lobby.system'),
        senderAvatar: '',
        text: message.content,
        timestamp,
        isSystem: true,
      };
    }

    return {
      id: message.id,
      senderId: message.senderUserId,
      senderName: isCurrentUser ? currentUserName : (message.senderUserId === 'anonymous' ? t('lobby.anonymous') : message.senderUserId),
      senderAvatar: isCurrentUser
        ? 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop'
        : 'https://images.unsplash.com/photo-1722270608841-35d7372a2e85?w=100&h=100&fit=crop',
      text: message.content,
      timestamp,
      isCurrentUser,
    };
  });

  const isHost = true;
  const readyCount = participants.filter((p) => p.isReady).length;
  const allReady = readyCount === participants.length;

  // Scroll chat to bottom when new messages arrive
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Animate the start button when all are ready
  useEffect(() => {
    if (allReady) {
      setShowStartPulse(true);
    }
  }, [allReady]);

  // Simulate a participant becoming ready after a short delay
  useEffect(() => {
    const t = setTimeout(() => {
      setParticipants((prev) =>
        prev.map((p) => (p.id === 3 ? { ...p, isReady: true } : p))
      );
    }, 4000);
    return () => clearTimeout(t);
  }, []);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(room.inviteCode).catch(() => {});
    setCodeCopied(true);
    setTimeout(() => setCodeCopied(false), 2000);
  };

  const handleToggleReady = () => {
    const next = !isReady;
    setIsReady(next);
    setParticipants((prev) =>
      prev.map((p) => (p.isCurrentUser ? { ...p, isReady: next } : p))
    );
  };

  const handleSendMessage = () => {
    const text = inputText.trim();
    if (!text) return;
    if (sendRoomMessage(text)) {
      setInputText('');
      inputRef.current?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="dark min-h-screen w-full bg-[#0a0a0f] text-[#f0f0f5] flex flex-col">
      {/* Top Navigation */}
      <TopNav />

      {/* ── Lobby Header ── */}
      <div className="sticky top-[65px] z-40 border-b border-[rgba(168,85,247,0.2)] bg-[rgba(10,10,15,0.9)] backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-0 justify-between">

          {/* Left: Room title + invite code */}
          <div className="flex flex-col gap-2">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-sm text-[#9ca3af]">
              <button
                onClick={() => navigate('/')}
                className="hover:text-[#a855f7] transition-colors"
              >
                {t('lobby.dashboard')}
              </button>
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
              <span className="text-[#f0f0f5]">{t('lobby.roomLobby')}</span>
            </div>

            {/* Title + LIVE badge */}
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-[#a855f7] via-[#ec4899] to-[#06b6d4] bg-clip-text text-transparent">
                {t(room.titleKey)}
              </h1>
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[rgba(236,72,153,0.15)] border border-[rgba(236,72,153,0.3)]">
                <span className="w-2 h-2 bg-[#ec4899] rounded-full animate-pulse shadow-[0_0_8px_rgba(236,72,153,0.8)]" />
                <span className="text-xs font-medium text-[#ec4899]">{t('lobby.lobbyBadge')}</span>
              </div>
            </div>

            {/* Invite Code */}
            <div className="flex items-center gap-2.5">
              <span className="text-xs text-[#9ca3af]">{t('lobby.inviteCode')}:</span>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[rgba(168,85,247,0.1)] border border-[rgba(168,85,247,0.25)]">
                <svg className="w-3.5 h-3.5 text-[#a855f7]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                </svg>
                <span className="text-sm font-mono font-medium text-[#a855f7] tracking-widest">
                  {room.inviteCode}
                </span>
                <button
                  onClick={handleCopyCode}
                  className="flex items-center gap-1 px-2 py-0.5 rounded-md text-xs transition-all"
                  style={{
                    color: codeCopied ? '#06b6d4' : '#9ca3af',
                    background: codeCopied ? 'rgba(6,182,212,0.1)' : 'transparent',
                  }}
                >
                  {codeCopied ? (
                    <>
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                      {t('lobby.copied')}
                    </>
                  ) : (
                    <>
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                      {t('lobby.copy')}
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right: Countdown timer */}
          <CountdownTimer totalSeconds={5 * 60} />
        </div>
      </div>

      {/* ── Main Content ── */}
      <div className="flex-1 flex overflow-hidden max-w-7xl mx-auto w-full px-4 sm:px-6 py-5 gap-5">

        {/* ── Left: Participant List ── */}
        <div className="hidden md:flex flex-col w-72 lg:w-80 flex-shrink-0">
          <div className="flex flex-col h-full rounded-2xl border border-[rgba(168,85,247,0.2)] bg-[rgba(20,20,30,0.4)] backdrop-blur-xl overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3.5 border-b border-[rgba(168,85,247,0.15)]">
              <div className="flex items-center gap-2.5">
                <svg className="w-4 h-4 text-[#a855f7]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                <h2 className="font-semibold text-sm">{t('lobby.participants')}</h2>
              </div>
              {/* Ready count pill */}
              <div
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border transition-all"
                style={{
                  color: allReady ? '#06b6d4' : '#9ca3af',
                  borderColor: allReady ? 'rgba(6,182,212,0.4)' : 'rgba(100,100,120,0.3)',
                  background: allReady ? 'rgba(6,182,212,0.1)' : 'rgba(40,40,50,0.4)',
                }}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full"
                  style={{
                    backgroundColor: allReady ? '#06b6d4' : '#6b7280',
                    boxShadow: allReady ? '0 0 6px rgba(6,182,212,0.8)' : 'none',
                  }}
                />
                {t('lobby.readyCount', { ready: readyCount, total: participants.length })}
              </div>
            </div>

            {/* Ready progress bar */}
            <div className="px-4 pt-3">
              <div className="w-full h-1 bg-[rgba(40,40,50,0.6)] rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{
                    width: `${(readyCount / participants.length) * 100}%`,
                    background: allReady
                      ? 'linear-gradient(90deg, #06b6d4, #a855f7)'
                      : 'linear-gradient(90deg, #a855f7, #ec4899)',
                    boxShadow: allReady
                      ? '0 0 10px rgba(6,182,212,0.5)'
                      : '0 0 10px rgba(168,85,247,0.5)',
                  }}
                />
              </div>
            </div>

            {/* Participant list */}
            <div className="flex-1 overflow-y-auto p-3 space-y-2 scrollbar-thin">
              {participants.map((p) => (
                <ParticipantRow key={p.id} participant={p} />
              ))}
            </div>

            {/* Ready toggle for current user */}
            <div className="p-3 border-t border-[rgba(168,85,247,0.15)]">
              <button
                onClick={handleToggleReady}
                className="w-full py-2.5 rounded-xl text-sm font-medium transition-all"
                style={
                  isReady
                    ? {
                        background: 'rgba(6,182,212,0.1)',
                        border: '1px solid rgba(6,182,212,0.35)',
                        color: '#06b6d4',
                        boxShadow: '0 0 15px rgba(6,182,212,0.2)',
                      }
                    : {
                        background: 'rgba(168,85,247,0.1)',
                        border: '1px solid rgba(168,85,247,0.3)',
                        color: '#a855f7',
                      }
                }
              >
                {isReady ? t('lobby.youAreReady') : t('lobby.markReady')}
              </button>
            </div>
          </div>
        </div>

        {/* ── Right: Group Chat ── */}
        <div className="flex-1 flex flex-col min-w-0">
          <div className="flex flex-col h-full rounded-2xl border border-[rgba(168,85,247,0.2)] bg-[rgba(20,20,30,0.4)] backdrop-blur-xl overflow-hidden">
            {/* Chat header */}
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[rgba(168,85,247,0.15)]">
              <div className="flex items-center gap-2.5">
                <svg className="w-4 h-4 text-[#ec4899]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                <h2 className="font-semibold text-sm">{t('lobby.groupChat')}</h2>
                <span className={`text-[10px] ${isChatConnected ? 'text-[#06b6d4]' : 'text-[#6b7280]'}`}>
                  {isChatConnected ? t('lobby.chatLive') : t('lobby.chatConnecting')}
                </span>
                <span className="text-xs text-[#9ca3af]">{t('lobby.chatHint')}</span>
              </div>
              <div className="flex -space-x-2">
                {participants.slice(0, 4).map((p) => (
                  <div
                    key={p.id}
                    className="w-6 h-6 rounded-full overflow-hidden border-2 border-[#0a0a0f]"
                  >
                    <img src={p.avatar} alt={p.name} className="w-full h-full object-cover" />
                  </div>
                ))}
                {participants.length > 4 && (
                  <div className="w-6 h-6 rounded-full border-2 border-[#0a0a0f] bg-[rgba(168,85,247,0.3)] flex items-center justify-center">
                    <span className="text-[9px] text-[#a855f7] font-medium">
                      +{participants.length - 4}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
              {messages.length === 0 ? (
                <div className="flex h-full items-center justify-center text-sm text-[#6b7280]">
                  {t('lobby.chatEmpty')}
                </div>
              ) : (
                messages.map((msg) => (
                  <MessageBubble key={msg.id} msg={msg} />
                ))
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Chat input */}
            <div className="p-4 border-t border-[rgba(168,85,247,0.15)]">
              <div
                className="flex items-center gap-3 px-4 py-2.5 rounded-xl border border-[rgba(168,85,247,0.2)] bg-[rgba(10,10,20,0.5)] focus-within:border-[rgba(168,85,247,0.5)] transition-all"
                style={{ boxShadow: 'inset 0 0 0 0 transparent' }}
              >
                {/* Emoji button */}
                <button 
                  className="flex-shrink-0 text-[#9ca3af] hover:text-[#a855f7] transition-colors"
                  aria-label={t('lobby.chatEmoji')}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </button>

                <input
                  ref={inputRef}
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder={t('lobby.chatPlaceholder')}
                  className="flex-1 bg-transparent text-sm text-[#f0f0f5] placeholder-[#6b7280] outline-none min-w-0"
                />

                {/* Send */}
                <button
                  onClick={handleSendMessage}
                  disabled={!inputText.trim() || !isChatConnected}
                  aria-label={t('lobby.chatSend')}
                  className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center transition-all"
                  style={{
                    background: inputText.trim() && isChatConnected
                      ? 'linear-gradient(135deg, #a855f7, #ec4899)'
                      : 'rgba(40,40,50,0.5)',
                    boxShadow: inputText.trim() && isChatConnected
                      ? '0 0 15px rgba(168,85,247,0.4)'
                      : 'none',
                    cursor: inputText.trim() && isChatConnected ? 'pointer' : 'not-allowed',
                  }}
                >
                  <svg
                    className="w-4 h-4 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                    />
                  </svg>
                </button>
              </div>
              <p className="text-[10px] text-[#6b7280] mt-2 text-center">
                {t('lobby.press')} <kbd className="px-1 py-0.5 rounded bg-[rgba(40,40,50,0.5)] border border-[rgba(100,100,120,0.3)] text-[10px]">{t('lobby.enterKey')}</kbd> {t('lobby.toSend')}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ── Sticky Footer ── */}
      <div className="sticky bottom-0 z-40 border-t border-[rgba(168,85,247,0.2)] bg-[rgba(10,10,15,0.95)] backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">

          {/* Left: Room stats */}
          <div className="hidden sm:flex items-center gap-5">
            <div className="flex items-center gap-2 text-sm">
              <div className="w-8 h-8 rounded-lg bg-[rgba(168,85,247,0.1)] border border-[rgba(168,85,247,0.2)] flex items-center justify-center">
                <svg className="w-4 h-4 text-[#a855f7]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <div>
                <div className="text-[#a855f7] font-medium">{participants.length} / 8</div>
                <div className="text-[10px] text-[#9ca3af]">{t('lobby.participants')}</div>
              </div>
            </div>
            <div className="w-px h-8 bg-[rgba(168,85,247,0.2)]" />
            <div className="flex items-center gap-2 text-sm">
              <div className="w-8 h-8 rounded-lg bg-[rgba(6,182,212,0.1)] border border-[rgba(6,182,212,0.2)] flex items-center justify-center">
                <svg className="w-4 h-4 text-[#06b6d4]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <div className="text-[#06b6d4] font-medium">{t('lobby.readyValue', { count: readyCount })}</div>
                <div className="text-[10px] text-[#9ca3af]">
                  {allReady ? t('lobby.allSet') : t('lobby.waitingCount', { count: participants.length - readyCount })}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Action buttons */}
          <div className="flex items-center gap-3 ml-auto">
            {/* Leave Room */}
            <button
              onClick={() => navigate('/')}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all border border-[rgba(239,68,68,0.3)] text-[#ef4444] bg-[rgba(239,68,68,0.05)] hover:bg-[rgba(239,68,68,0.12)] hover:border-[rgba(239,68,68,0.5)] hover:shadow-[0_0_15px_rgba(239,68,68,0.2)]"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              {t('lobby.leaveRoom')}
            </button>

            {/* Start Rotation — host only */}
            {isHost && (
              <button
                onClick={() => navigate(`/session/${roomId ?? '1'}`)}
                className="relative flex items-center gap-2.5 px-8 py-2.5 rounded-xl text-sm font-semibold text-white overflow-hidden transition-all"
                style={{
                  background: allReady
                    ? 'linear-gradient(135deg, #a855f7, #ec4899)'
                    : 'linear-gradient(135deg, rgba(168,85,247,0.6), rgba(236,72,153,0.6))',
                  boxShadow: allReady
                    ? '0 0 30px rgba(168,85,247,0.6), 0 0 60px rgba(236,72,153,0.3)'
                    : '0 0 15px rgba(168,85,247,0.3)',
                }}
              >
                {/* Animated glow ring when all ready */}
                {showStartPulse && allReady && (
                  <>
                    <span
                      className="absolute inset-0 rounded-xl animate-ping opacity-20"
                      style={{ background: 'linear-gradient(135deg, #a855f7, #ec4899)' }}
                    />
                  </>
                )}

                {/* Shimmer overlay */}
                <span
                  className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background:
                      'linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.15) 50%, transparent 60%)',
                  }}
                />

                <svg className="w-5 h-5 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                <span className="relative z-10">{t('lobby.startRotation')}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
