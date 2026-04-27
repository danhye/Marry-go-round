import { useTranslation } from 'react-i18next';
import { TopNav } from './TopNav';
import { ActiveRoomCard } from './ActiveRoomCard';
import { UpcomingSchedule } from './UpcomingSchedule';
import { MatchedHistory } from './MatchedHistory';

export function Dashboard() {
  const { t } = useTranslation();
  const activeRooms = [
    {
      id: 1,
      title: t('dashboard.rooms.fridayNightVibes'),
      hostName: "Sarah M.",
      hostAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
      currentCapacity: 6,
      maxCapacity: 8,
      roundDuration: 3,
      tags: [t('dashboard.tags.age25to35'), t('dashboard.tags.professionals')],
      isLive: true
    },
    {
      id: 2,
      title: t('dashboard.rooms.coffeeLoversMeetup'),
      hostName: "Alex J.",
      hostAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
      currentCapacity: 4,
      maxCapacity: 10,
      roundDuration: 5,
      tags: [t('dashboard.tags.age30to40'), t('dashboard.tags.casual')],
      isLive: true
    },
    {
      id: 3,
      title: t('dashboard.rooms.techAndTalk'),
      hostName: "Jordan K.",
      hostAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
      currentCapacity: 8,
      maxCapacity: 12,
      roundDuration: 4,
      tags: [t('dashboard.tags.techEnthusiasts')],
      isLive: true
    },
    {
      id: 4,
      title: t('dashboard.rooms.weekendWarriors'),
      hostName: "Chris P.",
      hostAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
      currentCapacity: 3,
      maxCapacity: 8,
      roundDuration: 3,
      tags: [t('dashboard.tags.adventure')],
      isLive: true
    },
    {
      id: 5,
      title: t('dashboard.rooms.creativeMinds'),
      hostName: "Taylor B.",
      hostAvatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&h=100&fit=crop",
      currentCapacity: 5,
      maxCapacity: 8,
      roundDuration: 5,
      tags: [t('dashboard.tags.artists'), t('dashboard.tags.writers')],
      isLive: true
    },
    {
      id: 6,
      title: t('dashboard.rooms.fitnessAndFriends'),
      hostName: "Morgan L.",
      hostAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop",
      currentCapacity: 2,
      maxCapacity: 6,
      roundDuration: 3,
      tags: [t('dashboard.tags.healthAndWellness')],
      isLive: true
    }
  ];

  return (
    <div className="dark min-h-screen w-full bg-[#0a0a0f] text-[#f0f0f5]">
      <TopNav />

      <div className="flex">
        {/* Main Content */}
        <main className="flex-1 p-6 lg:p-8">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-[#a855f7] via-[#ec4899] to-[#06b6d4] bg-clip-text text-transparent">
                {t('dashboard.title')}
              </h1>
              <p className="text-[#9ca3af]">{t('dashboard.subtitle')}</p>
            </div>

            {/* Stats Bar */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <div className="rounded-xl p-6 border border-[rgba(168,85,247,0.2)] backdrop-blur-xl bg-[rgba(20,20,30,0.4)]">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-[#9ca3af] mb-1">{t('dashboard.totalActiveRooms')}</p>
                    <p className="text-3xl font-bold text-[#a855f7]">{activeRooms.length}</p>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#a855f7] to-[#ec4899] flex items-center justify-center shadow-[0_0_20px_rgba(168,85,247,0.5)]">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="rounded-xl p-6 border border-[rgba(236,72,153,0.2)] backdrop-blur-xl bg-[rgba(20,20,30,0.4)]">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-[#9ca3af] mb-1">{t('dashboard.peopleOnline')}</p>
                    <p className="text-3xl font-bold text-[#ec4899]">142</p>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-[#ec4899] flex items-center justify-center shadow-[0_0_20px_rgba(236,72,153,0.5)]">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.636 18.364a9 9 0 010-12.728m12.728 0a9 9 0 010 12.728m-9.9-2.829a5 5 0 010-7.07m7.072 0a5 5 0 010 7.07M13 12a1 1 0 11-2 0 1 1 0 012 0z" />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="rounded-xl p-6 border border-[rgba(6,182,212,0.2)] backdrop-blur-xl bg-[rgba(20,20,30,0.4)]">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-[#9ca3af] mb-1">{t('dashboard.yourMatches')}</p>
                    <p className="text-3xl font-bold text-[#06b6d4]">23</p>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-[#06b6d4] flex items-center justify-center shadow-[0_0_20px_rgba(6,182,212,0.5)]">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Active Rooms Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {activeRooms.map(room => (
                <ActiveRoomCard key={room.id} room={room} />
              ))}
            </div>
          </div>
        </main>

        {/* Sidebar */}
        <aside className="hidden xl:block w-96 border-l border-[rgba(168,85,247,0.2)] bg-[rgba(20,20,30,0.3)] backdrop-blur-xl p-6 overflow-y-auto">
          <UpcomingSchedule />
          <div className="mt-8">
            <MatchedHistory />
          </div>
        </aside>
      </div>
    </div>
  );
}
