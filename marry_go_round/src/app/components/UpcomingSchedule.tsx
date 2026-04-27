import { useTranslation } from 'react-i18next';

export function UpcomingSchedule() {
  const { t } = useTranslation();
  const upcomingEvents = [
    {
      id: 1,
      title: t('schedule.events.happyHourConnections'),
      date: t('schedule.dates.today'),
      time: "6:00 PM",
      participants: 12,
      color: "#a855f7"
    },
    {
      id: 2,
      title: t('schedule.events.weekendBrunchMeetup'),
      date: t('schedule.dates.tomorrow'),
      time: "11:00 AM",
      participants: 8,
      color: "#ec4899"
    },
    {
      id: 3,
      title: t('schedule.events.gameNightSocial'),
      date: t('schedule.dates.apr29'),
      time: "7:30 PM",
      participants: 10,
      color: "#06b6d4"
    }
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">{t('schedule.title')}</h2>
        <button className="text-sm text-[#a855f7] hover:text-[#ec4899] transition-colors">
          {t('schedule.viewAll')}
        </button>
      </div>

      <div className="space-y-3">
        {upcomingEvents.map(event => (
          <div
            key={event.id}
            className="rounded-xl p-4 border border-[rgba(168,85,247,0.2)] backdrop-blur-xl bg-[rgba(20,20,30,0.4)] hover:border-[rgba(168,85,247,0.4)] transition-all cursor-pointer group"
          >
            <div className="flex items-start gap-3">
              <div
                className="w-1 h-full rounded-full self-stretch"
                style={{
                  backgroundColor: event.color,
                  boxShadow: `0 0 10px ${event.color}80`
                }}
              ></div>
              <div className="flex-1 min-w-0">
                <h3 className="font-medium mb-1 text-sm group-hover:text-[#a855f7] transition-colors">
                  {event.title}
                </h3>
                <div className="flex items-center gap-2 text-xs text-[#9ca3af] mb-2">
                  <div className="flex items-center gap-1">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span>{event.date}</span>
                  </div>
                  <span>•</span>
                  <div className="flex items-center gap-1">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>{event.time}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="flex -space-x-2">
                    {[...Array(Math.min(3, event.participants))].map((_, i) => (
                      <div
                        key={i}
                        className="w-5 h-5 rounded-full border-2 border-[#0a0a0f] bg-gradient-to-br from-[#a855f7] to-[#ec4899]"
                      ></div>
                    ))}
                  </div>
                  <span className="text-xs text-[#9ca3af]">
                    {t('schedule.attending', { count: event.participants })}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
