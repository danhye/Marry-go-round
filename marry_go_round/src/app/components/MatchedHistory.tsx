import { useTranslation } from 'react-i18next';

export function MatchedHistory() {
  const { t } = useTranslation();
  const recentMatches = [
    {
      id: 1,
      name: "Emma Wilson",
      avatar: "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=100&h=100&fit=crop",
      matchedAt: t('matches.times.twoHoursAgo'),
      commonInterests: [t('matches.interests.photography'), t('matches.interests.travel')],
      matchScore: 92
    },
    {
      id: 2,
      name: "James Rodriguez",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop",
      matchedAt: t('matches.times.fiveHoursAgo'),
      commonInterests: [t('matches.interests.music'), t('matches.interests.cooking')],
      matchScore: 88
    },
    {
      id: 3,
      name: "Olivia Chen",
      avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&h=100&fit=crop",
      matchedAt: t('matches.times.yesterday'),
      commonInterests: [t('matches.interests.fitness'), t('matches.interests.tech')],
      matchScore: 85
    },
    {
      id: 4,
      name: "Michael Brown",
      avatar: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=100&h=100&fit=crop",
      matchedAt: t('matches.times.yesterday'),
      commonInterests: [t('matches.interests.gaming'), t('matches.interests.movies')],
      matchScore: 90
    }
  ];

  const getScoreColor = (score: number) => {
    if (score >= 90) return '#ec4899';
    if (score >= 85) return '#a855f7';
    return '#06b6d4';
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">{t('matches.title')}</h2>
        <button className="text-sm text-[#a855f7] hover:text-[#ec4899] transition-colors">
          {t('matches.seeAll')}
        </button>
      </div>

      <div className="space-y-3">
        {recentMatches.map(match => (
          <div
            key={match.id}
            className="rounded-xl p-4 border border-[rgba(168,85,247,0.2)] backdrop-blur-xl bg-[rgba(20,20,30,0.4)] hover:border-[rgba(168,85,247,0.4)] transition-all cursor-pointer group"
          >
            <div className="flex items-start gap-3">
              {/* Avatar */}
              <div className="relative">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#a855f7] shadow-[0_0_15px_rgba(168,85,247,0.4)] group-hover:shadow-[0_0_20px_rgba(168,85,247,0.6)] transition-all">
                  <img
                    src={match.avatar}
                    alt={match.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Match Score Badge */}
                <div
                  className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold text-white border-2 border-[#0a0a0f]"
                  style={{
                    backgroundColor: getScoreColor(match.matchScore),
                    boxShadow: `0 0 10px ${getScoreColor(match.matchScore)}80`
                  }}
                >
                  {match.matchScore}
                </div>
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <h3 className="font-medium mb-0.5 group-hover:text-[#a855f7] transition-colors">
                  {match.name}
                </h3>
                <p className="text-xs text-[#9ca3af] mb-2">{match.matchedAt}</p>

                {/* Common Interests */}
                <div className="flex flex-wrap gap-1.5">
                  {match.commonInterests.map((interest, index) => (
                    <span
                      key={index}
                      className="px-2 py-0.5 rounded-md bg-[rgba(168,85,247,0.1)] text-[10px] text-[#a855f7] border border-[rgba(168,85,247,0.2)]"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>

              {/* Chat Button */}
              <button 
                className="p-2 rounded-lg bg-gradient-to-br from-[#a855f7] to-[#ec4899] text-white shadow-[0_0_15px_rgba(168,85,247,0.4)] hover:shadow-[0_0_20px_rgba(168,85,247,0.6)] transition-all opacity-0 group-hover:opacity-100"
                aria-label={t('matches.chatWith', { name: match.name })}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* View All Matches CTA */}
      <button className="w-full mt-4 px-4 py-3 rounded-xl bg-[rgba(20,20,30,0.6)] text-[#a855f7] font-medium border border-[rgba(168,85,247,0.3)] backdrop-blur-md hover:border-[rgba(168,85,247,0.6)] hover:bg-[rgba(168,85,247,0.1)] transition-all">
        {t('matches.viewAll')}
      </button>
    </div>
  );
}
