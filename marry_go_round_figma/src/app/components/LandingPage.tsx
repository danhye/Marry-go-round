import { Heart, Users, MessageCircle } from 'lucide-react';
import { Header } from './Header';
import { FloatingElements } from './ScrapbookDecorations';

interface LandingPageProps {
  onLogin: () => void;
  onSignupClick: () => void;
}

export function LandingPage({ onLogin, onSignupClick }: LandingPageProps) {

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFF8E7] via-[#FFFBF5] to-[#F0E5FF] relative">
      <FloatingElements />
      <Header
        isLoggedIn={false}
        onLoginToggle={onLogin}
        onChatClick={onLogin}
        onHomeClick={() => {}}
        onProfileClick={onLogin}
        onSignupClick={onSignupClick}
        onPasswordResetClick={() => {}}
        notificationCount={0}
        activeTab="home"
        onNotificationNavigate={() => {}}
      />

      <main className="container mx-auto px-4 py-12">
        <div className="max-w-5xl w-full mx-auto relative z-10">
        {/* Hero Section */}
        <div
          className="relative rounded-3xl shadow-2xl p-12 md:p-16 border-4 border-white/50 transform rotate-1 hover:rotate-0 transition-transform duration-300"
          style={{
            background: 'linear-gradient(135deg, #FFFBF5 0%, #FEF7ED 100%)',
            backgroundImage: `
              linear-gradient(135deg, #FFFBF5 0%, #FEF7ED 100%),
              url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' /%3E%3CfeColorMatrix values='0 0 0 0 0.9 0 0 0 0 0.9 0 0 0 0 0.9 0 0 0 0.03 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")
            `,
            backgroundBlendMode: 'multiply',
          }}
        >
          {/* Decorative washi tape at top */}
          <div className="absolute -top-3 left-1/4 w-32 h-6 bg-gradient-to-r from-pink-200/40 via-purple-200/40 to-pink-200/40 border-y border-pink-300/30 transform -rotate-3"></div>
          <div className="absolute -top-3 right-1/4 w-28 h-6 bg-white/30 backdrop-blur-sm border-y border-white/50 transform rotate-6"></div>

          {/* Bulletin pins */}
          <div className="absolute -top-2 left-12">
            <div className="relative w-4 h-4">
              <div className="absolute inset-0 rounded-full shadow-lg bg-gradient-to-br from-[#FF69B4] to-[#C2185B]"></div>
              <div className="absolute top-1 left-1 w-1.5 h-1.5 rounded-full bg-white/40"></div>
            </div>
          </div>
          <div className="absolute -top-2 right-12">
            <div className="relative w-4 h-4">
              <div className="absolute inset-0 rounded-full shadow-lg bg-gradient-to-br from-[#A8E6FF] to-[#6EC1E4]"></div>
              <div className="absolute top-1 left-1 w-1.5 h-1.5 rounded-full bg-white/40"></div>
            </div>
          </div>

          {/* Hero Illustration */}
          <div className="flex justify-center mb-12">
            <div className="relative">
              <div className="flex items-center justify-center gap-8 md:gap-12">
                {/* Left person sticker */}
                <div className="relative w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-br from-[#FFB3D9] to-[#FF69B4] flex items-center justify-center shadow-xl border-4 border-white transform -rotate-6 hover:rotate-0 hover:scale-110 transition-all">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/60 to-transparent"></div>
                  <Users className="w-12 h-12 md:w-16 md:h-16 text-white relative z-10" />
                </div>

                {/* Heart icon in middle with starburst */}
                <div className="relative">
                  <svg className="absolute -inset-8 w-32 h-32 md:w-40 md:h-40 animate-pulse opacity-30" viewBox="0 0 60 60">
                    <path d="M30 0L32.5 27.5L60 30L32.5 32.5L30 60L27.5 32.5L0 30L27.5 27.5L30 0Z" fill="#FFD93D" opacity="0.9" />
                  </svg>
                  <div className="relative w-20 h-20 md:w-24 md:h-24 rounded-full bg-gradient-to-br from-[#FFE97F] to-[#FFD93D] flex items-center justify-center shadow-2xl border-4 border-white z-10">
                    <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/60 to-transparent"></div>
                    <Heart className="w-10 h-10 md:w-12 md:h-12 text-[#FF69B4] fill-[#FF69B4] relative z-10 animate-pulse" />
                  </div>
                </div>

                {/* Right person sticker */}
                <div className="relative w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-br from-[#A8E6FF] to-[#6EC1E4] flex items-center justify-center shadow-xl border-4 border-white transform rotate-6 hover:rotate-0 hover:scale-110 transition-all">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/60 to-transparent"></div>
                  <MessageCircle className="w-12 h-12 md:w-16 md:h-16 text-white relative z-10" />
                </div>
              </div>

              {/* Hand-drawn connecting arrows */}
              <div className="absolute top-1/2 left-0 right-0 -translate-y-1/2 -z-10 opacity-40">
                <svg className="w-full h-4" viewBox="0 0 400 20" preserveAspectRatio="none">
                  <path d="M0 10 Q100 5, 200 10 T400 10" stroke="#FF69B4" strokeWidth="3" fill="none" strokeLinecap="round" strokeDasharray="5 3" />
                </svg>
              </div>
            </div>
          </div>

          {/* Headline with decorative elements */}
          <div className="text-center mb-6 relative">
            <span className="absolute -top-4 left-1/4 text-3xl animate-pulse">✨</span>
            <span className="absolute -top-4 right-1/4 text-3xl animate-pulse" style={{ animationDelay: '0.5s' }}>💕</span>
            <h1 className="text-4xl md:text-5xl text-gray-900 font-english-bold tracking-tight">
              Meet someone new,
              <br />
              <span className="text-[#FF69B4]">one conversation at a time</span>
            </h1>
            {/* Decorative underline */}
            <svg className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3/4 h-4" viewBox="0 0 400 20" preserveAspectRatio="none">
              <path d="M5 12 Q100 8, 200 12 T395 12" stroke="#FFD93D" strokeWidth="5" fill="none" strokeLinecap="round"/>
            </svg>
          </div>

          {/* Description */}
          <p className="text-center text-lg md:text-xl text-gray-700 mb-12 max-w-2xl mx-auto leading-relaxed font-korean-body">
            Join curated sessions and connect through meaningful 1:1 conversations.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-md mx-auto relative">
            <div className="absolute -top-8 left-1/3 text-2xl opacity-40 animate-pulse">→</div>
            <div className="absolute -bottom-8 right-1/3 text-2xl opacity-40 animate-pulse" style={{ animationDelay: '0.5s' }}>←</div>

            <button
              onClick={onSignupClick}
              className="relative w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-[#FFB3D9] to-[#D9B3FF] text-white rounded-2xl hover:scale-105 hover:rotate-2 transition-all shadow-xl border-4 border-white font-korean-heading text-lg overflow-visible"
            >
              <span className="absolute -top-2 -right-2 text-2xl">✨</span>
              Sign Up
            </button>
            <button
              onClick={onLogin}
              className="relative w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-[#FFE97F] to-[#A8E6FF] text-gray-800 rounded-2xl hover:scale-105 hover:-rotate-2 transition-all shadow-xl border-4 border-white font-korean-heading text-lg overflow-visible"
            >
              <span className="absolute -top-2 -right-2 text-2xl">💫</span>
              Log In
            </button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          <div
            className="relative group rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 transform -rotate-1 hover:rotate-0 hover:-translate-y-2 border-4 overflow-visible"
            style={{ backgroundColor: '#FFB3D9', borderColor: '#FF69B4' }}
          >
            {/* Paper texture effect */}
            <div className="absolute inset-0 opacity-5 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iYSIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIj48cmVjdCB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIGZpbGw9Im5vbmUiLz48Y2lyY2xlIGN4PSIyIiBjeT0iMiIgcj0iMSIgZmlsbD0iIzAwMCIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNhKSIvPjwvc3ZnPg==')]"></div>

            {/* Corner fold */}
            <div className="absolute -top-1 -right-1 w-8 h-8 bg-white/30 transform rotate-45 origin-bottom-left"></div>

            <div className="relative z-10 bg-white/50 w-14 h-14 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-12 transition-transform border-3 border-white">
              <Users className="w-7 h-7 text-gray-800" />
            </div>

            <h3 className="mb-3 text-gray-900 font-korean-heading text-xl relative z-10">
              Curated Sessions
            </h3>

            <p className="text-gray-800 text-sm leading-relaxed font-korean-body relative z-10">
              Join scheduled group sessions designed for meaningful connections
            </p>
          </div>

          <div
            className="relative group rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 transform rotate-2 hover:rotate-0 hover:-translate-y-2 border-4 overflow-visible"
            style={{ backgroundColor: '#A8E6FF', borderColor: '#6EC1E4' }}
          >
            {/* Paper texture effect */}
            <div className="absolute inset-0 opacity-5 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iYSIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIj48cmVjdCB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIGZpbGw9Im5vbmUiLz48Y2lyY2xlIGN4PSIyIiBjeT0iMiIgcj0iMSIgZmlsbD0iIzAwMCIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNhKSIvPjwvc3ZnPg==')]"></div>

            {/* Corner fold */}
            <div className="absolute -top-1 -right-1 w-8 h-8 bg-white/30 transform rotate-45 origin-bottom-left"></div>

            <div className="relative z-10 bg-white/50 w-14 h-14 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-12 transition-transform border-3 border-white">
              <MessageCircle className="w-7 h-7 text-gray-800" />
            </div>

            <h3 className="mb-3 text-gray-900 font-korean-heading text-xl relative z-10">
              1:1 Conversations
            </h3>

            <p className="text-gray-800 text-sm leading-relaxed font-korean-body relative z-10">
              Connect through private video chats in a comfortable environment
            </p>
          </div>

          <div
            className="relative group rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 transform -rotate-2 hover:rotate-0 hover:-translate-y-2 border-4 overflow-visible"
            style={{ backgroundColor: '#D9B3FF', borderColor: '#B388EB' }}
          >
            {/* Paper texture effect */}
            <div className="absolute inset-0 opacity-5 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iYSIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIj48cmVjdCB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIGZpbGw9Im5vbmUiLz48Y2lyY2xlIGN4PSIyIiBjeT0iMiIgcj0iMSIgZmlsbD0iIzAwMCIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNhKSIvPjwvc3ZnPg==')]"></div>

            {/* Corner fold */}
            <div className="absolute -top-1 -right-1 w-8 h-8 bg-white/30 transform rotate-45 origin-bottom-left"></div>

            <div className="relative z-10 bg-white/50 w-14 h-14 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-12 transition-transform border-3 border-white">
              <Heart className="w-7 h-7 text-gray-800" />
            </div>

            <h3 className="mb-3 text-gray-900 font-korean-heading text-xl relative z-10">
              Mutual Matching
            </h3>

            <p className="text-gray-800 text-sm leading-relaxed font-korean-body relative z-10">
              Continue chatting with people you both liked after the session
            </p>
          </div>
        </div>
        </div>
      </main>
    </div>
  );
}
