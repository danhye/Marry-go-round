import { useTranslation } from 'react-i18next';

interface ActiveRoomCardProps {
  room: {
    id: number;
    title: string;
    hostName: string;
    hostAvatar: string;
    currentCapacity: number;
    maxCapacity: number;
    roundDuration: number;
    tags: string[];
    isLive: boolean;
  };
}

export function ActiveRoomCard({ room }: ActiveRoomCardProps) {
  const { t } = useTranslation();
  const capacityPercentage = (room.currentCapacity / room.maxCapacity) * 100;
  const isNearlyFull = capacityPercentage >= 75;

  const handleJoin = () => {
    window.location.href = `/lobby/${room.id}`;
  };

  return (
    <div className="group rounded-2xl p-6 border border-[rgba(168,85,247,0.2)] backdrop-blur-xl bg-[rgba(20,20,30,0.4)] hover:border-[rgba(168,85,247,0.4)] hover:shadow-[0_0_30px_rgba(168,85,247,0.2)] transition-all">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold mb-1">{room.title}</h3>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full overflow-hidden border border-[rgba(168,85,247,0.3)]">
              <img
                src={room.hostAvatar}
                alt={room.hostName}
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-sm text-[#9ca3af]">{room.hostName}</span>
          </div>
        </div>

        {/* Live Indicator */}
        {room.isLive && (
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[rgba(236,72,153,0.2)] border border-[rgba(236,72,153,0.3)]">
            <span className="w-2 h-2 bg-[#ec4899] rounded-full animate-pulse shadow-[0_0_8px_rgba(236,72,153,0.8)]"></span>
            <span className="text-xs font-medium text-[#ec4899]">{t('roomCard.live')}</span>
          </div>
        )}
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-4">
        {room.tags.map((tag, index) => (
          <span
            key={index}
            className="px-2.5 py-1 rounded-lg bg-[rgba(168,85,247,0.1)] text-xs text-[#a855f7] border border-[rgba(168,85,247,0.2)]"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 mb-5">
        {/* Capacity */}
        <div>
          <div className="flex items-center gap-1.5 mb-2">
            <svg className="w-4 h-4 text-[#9ca3af]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
            <span className="text-xs text-[#9ca3af]">{t('roomCard.capacity')}</span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className={`text-xl font-bold ${isNearlyFull ? 'text-[#ec4899]' : 'text-[#06b6d4]'}`}>
              {room.currentCapacity}
            </span>
            <span className="text-sm text-[#9ca3af]">/ {room.maxCapacity}</span>
          </div>
          <div className="mt-2 w-full h-1.5 bg-[rgba(40,40,50,0.5)] rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all ${
                isNearlyFull
                  ? 'bg-gradient-to-r from-[#ec4899] to-[#a855f7] shadow-[0_0_10px_rgba(236,72,153,0.5)]'
                  : 'bg-gradient-to-r from-[#06b6d4] to-[#a855f7] shadow-[0_0_10px_rgba(6,182,212,0.5)]'
              }`}
              style={{ width: `${capacityPercentage}%` }}
            ></div>
          </div>
        </div>

        {/* Round Duration */}
        <div>
          <div className="flex items-center gap-1.5 mb-2">
            <svg className="w-4 h-4 text-[#9ca3af]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-xs text-[#9ca3af]">{t('roomCard.roundTime')}</span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-xl font-bold text-[#a855f7]">{room.roundDuration}</span>
            <span className="text-sm text-[#9ca3af]">{t('roomCard.minutes')}</span>
          </div>
        </div>
      </div>

      {/* Join Button */}
      <button
        onClick={handleJoin}
        className="w-full px-4 py-3 rounded-xl bg-gradient-to-r from-[#a855f7] to-[#ec4899] text-white font-medium shadow-[0_0_20px_rgba(168,85,247,0.4)] hover:shadow-[0_0_30px_rgba(168,85,247,0.7)] transition-all group-hover:scale-[1.02]">
        {t('roomCard.joinRoom')}
      </button>
    </div>
  );
}
