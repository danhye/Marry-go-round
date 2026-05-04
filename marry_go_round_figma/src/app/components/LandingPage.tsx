import { Heart, MessageCircle, Users } from 'lucide-react';

interface LandingPageProps {
  onLogin: () => void;
  onSignupClick: () => void;
}

export function LandingPage({ onLogin, onSignupClick }: LandingPageProps) {
  return (
    <div className="bg-background text-on-background font-body-md min-h-screen flex flex-col pt-20 pb-safe">
      <nav className="fixed top-0 w-full z-50 border-b border-zinc-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] bg-white antialiased">
        <div className="flex justify-between items-center max-w-[1280px] mx-auto px-6 h-20">
          <button onClick={onSignupClick} className="flex items-center gap-3 cursor-pointer hover:opacity-90 transition-opacity">
            <img src="/logo.png" alt="Marry Go Round 로고" className="h-12 w-auto object-contain" />
            <div className="hidden md:flex flex-col justify-center">
              <div className="text-[28px] leading-none font-extrabold tracking-tight text-zinc-900 font-display-lg flex items-center">
                M<Heart className="w-6 h-6 mx-[1px] fill-[#ba1a1a] text-[#ba1a1a]" />RRY <span className="ml-2">Go Round</span>
              </div>
              <div className="text-[13.5px] font-medium tracking-[0.03em] text-zinc-600 mt-1">
                로테이션 소개팅 서비스
              </div>
            </div>
          </button>

          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={onLogin}
              className="text-zinc-500 hover:text-pink-500 transition-colors hover:bg-zinc-50 rounded-md px-4 py-2 active:scale-95 duration-200 ease-in-out font-medium"
            >
              로그인
            </button>
            <button
              onClick={onSignupClick}
              className="bg-pink-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-pink-700 transition-colors active:scale-95 duration-200 ease-in-out shadow-sm"
            >
              회원가입
            </button>
          </div>
        </div>
      </nav>

      <main className="flex-grow flex flex-col items-center w-full max-w-[1280px] mx-auto px-6 py-8 md:py-12 gap-16">
        <section className="w-full relative overflow-hidden rounded-3xl bg-surface-container-lowest shadow-[0_8px_30px_rgba(0,0,0,0.08)] flex flex-col items-center justify-center p-12 md:p-24 text-center">
          <div className="flex flex-col items-center gap-6 z-10 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-fixed text-on-primary-fixed-variant font-label-md text-label-md">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1", fontSize: "18px" }}>auto_awesome</span>
              다음 세션 참여하기
            </div>

            <h1 className="font-display-lg text-[40px] md:text-display-lg text-on-surface leading-tight">
              한 번의 대화로<br />
              <span className="text-primary">새로운 인연을 만나보세요</span>
            </h1>

            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl mx-auto">
              정해진 시간에 함께 참여하고, 진심이 오가는 1:1 대화로 서로를 알아가세요.
            </p>

            <div className="flex items-center gap-4 mt-6">
              <button
                onClick={onSignupClick}
                className="bg-pink-600 text-white px-8 py-4 rounded-xl font-label-md text-label-md shadow-[0_4px_14px_rgba(219,39,119,0.4)] hover:bg-pink-700 transition-all active:scale-95 flex items-center gap-2"
              >
                시작하기
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
              <button
                onClick={onLogin}
                className="bg-surface-container-high text-on-surface px-8 py-4 rounded-xl font-label-md text-label-md hover:bg-surface-variant transition-all active:scale-95"
              >
                로그인
              </button>
            </div>
          </div>
        </section>

        <section className="w-full flex flex-col gap-10 max-w-5xl mx-auto">
          <div className="text-center flex flex-col gap-2">
            <h2 className="font-headline-lg text-headline-lg text-on-surface">Marry Go Round가 특별한 이유</h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant">
              끝없는 스와이프보다, 한 사람에게 집중하는 만남을 설계했습니다.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-surface-container-lowest p-8 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-surface-variant flex flex-col items-center text-center gap-4 hover:-translate-y-1 transition-transform duration-300">
              <div className="w-16 h-16 rounded-full bg-primary-fixed flex items-center justify-center text-primary">
                <Users className="w-8 h-8" />
              </div>
              <h3 className="font-headline-md text-2xl text-on-surface mt-2">정해진 세션</h3>
              <p className="font-body-md text-body-md text-on-surface-variant leading-7">
                <span className="block whitespace-nowrap">같은 시간에 모여</span>
                <span className="block whitespace-nowrap">첫 대화를 시작해요.</span>
              </p>
            </div>

            <div className="bg-surface-container-lowest p-8 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-surface-variant flex flex-col items-center text-center gap-4 hover:-translate-y-1 transition-transform duration-300">
              <div className="w-16 h-16 rounded-full bg-[#A8E6FF] flex items-center justify-center text-[#0277BD]">
                <MessageCircle className="w-8 h-8" />
              </div>
              <h3 className="font-headline-md text-2xl text-on-surface mt-2">일대일 대화</h3>
              <p className="font-body-md text-body-md text-on-surface-variant leading-7">
                <span className="block whitespace-nowrap">한 사람에게 집중하며</span>
                <span className="block whitespace-nowrap">차분히 알아가요.</span>
              </p>
            </div>

            <div className="bg-surface-container-lowest p-8 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-surface-variant flex flex-col items-center text-center gap-4 hover:-translate-y-1 transition-transform duration-300">
              <div className="w-16 h-16 rounded-full bg-[#FFE97F] flex items-center justify-center text-[#9E8200]">
                <Heart className="w-8 h-8" />
              </div>
              <h3 className="font-headline-md text-2xl text-on-surface mt-2">서로의 선택</h3>
              <p className="font-body-md text-body-md text-on-surface-variant leading-7">
                <span className="block whitespace-nowrap">서로 호감을 느끼면</span>
                <span className="block whitespace-nowrap">대화를 이어가요.</span>
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="w-full py-12 mt-auto bg-zinc-50 border-t border-zinc-200 text-sm hidden md:block">
        <div className="max-w-[1280px] mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <button onClick={onSignupClick} className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity">
            <img src="/logo.png" alt="Marry Go Round 로고" className="h-10 w-auto opacity-90" />
            <div className="flex flex-col justify-center">
              <div className="text-[22px] leading-none font-extrabold tracking-tight text-zinc-800 font-display-lg flex items-center">
                M<Heart className="w-4 h-4 mx-[1px] fill-[#ba1a1a] text-[#ba1a1a]" />RRY <span className="ml-1.5">Go Round</span>
              </div>
              <div className="text-[11px] font-medium tracking-[0.03em] text-zinc-500 mt-1">
                로테이션 소개팅 서비스
              </div>
            </div>
          </button>
          <div className="flex gap-6">
            <a className="text-zinc-500 hover:text-pink-500 hover:underline decoration-pink-300 underline-offset-4 transition-all duration-300 cursor-pointer">안전 가이드</a>
            <a className="text-zinc-500 hover:text-pink-500 hover:underline decoration-pink-300 underline-offset-4 transition-all duration-300 cursor-pointer">개인정보처리방침</a>
            <a className="text-zinc-500 hover:text-pink-500 hover:underline decoration-pink-300 underline-offset-4 transition-all duration-300 cursor-pointer">이용약관</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
