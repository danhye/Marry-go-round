interface HomePageProps {
  onJoin: () => void;
}

export function HomePage({ onJoin }: HomePageProps) {
  return (
    <>
      <main className="flex-grow flex flex-col items-center w-full max-w-container-max mx-auto px-6 py-8 md:py-12 gap-12">
        <section className="w-full relative overflow-hidden rounded-3xl bg-surface-container-lowest shadow-sm border border-zinc-100 flex flex-col md:flex-row items-start md:items-center justify-between p-8 md:p-12 gap-8 group">
          <div className="flex flex-col gap-4 max-w-2xl z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-100 text-primary-900 w-max font-label-md text-label-md">
              <span className="material-symbols-outlined text-[18px]">auto_awesome</span>
              오늘 밤 8시 시작
            </div>
            <h1 className="font-display-lg text-display-lg text-on-surface whitespace-nowrap">새로운 인연을 만나보세요.</h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant mt-4">
              끝없는 스와이프 대신, 정해진 시간에 시작되는 온라인 소개팅에 참여해보세요.<br />
              몇 가지 질문을 바탕으로 어울리는 상대와 짧지만 의미 있는 대화를 나눌 수 있습니다.
            </p>
          </div>
          <div className="flex flex-col items-start md:items-end gap-3 shrink-0 z-10">
            <button
              onClick={onJoin}
              className="bg-primary-600 text-white px-8 py-4 rounded-xl font-label-md text-label-md shadow-[0_4px_14px_rgba(219,39,119,0.3)] hover:bg-primary-700 transition-all active:scale-95 flex items-center gap-2 whitespace-nowrap"
            >
              온라인 소개팅 참여하기
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
            <span className="font-body-md text-body-md text-zinc-500">참여 인원이 제한되어 있어요</span>
          </div>
        </section>

        <section className="w-full flex flex-col gap-10 max-w-3xl mx-auto text-center mb-16">
          <div className="flex flex-col gap-2 border-b border-surface-variant pb-6 mb-2 text-center">
            <h2 className="font-headline-lg text-headline-lg text-on-surface">진행 방식</h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant">첫 소개팅 세션 전에 알아두면 좋은 안내입니다.</p>
          </div>
          <div className="flex flex-col gap-10">
            <div className="flex flex-col gap-4 font-body-lg text-on-surface-variant items-center">
              <p>1. 세션 시작 10분 전부터 입장할 수 있습니다.</p>
              <p>2. 시작 시간이 지나면 입장이 제한될 수 있습니다.</p>
              <p>3. 입장 전에 카메라와 마이크 상태를 한 번 더 확인해주세요.</p>
              <p>4. 한 사람과 약 5분 동안 대화를 나눕니다.</p>
              <p>5. 대화 후 기억하고 싶은 점을 간단히 메모해보세요.</p>
            </div>
          </div>
        </section>
      </main>

      <nav className="md:hidden fixed bottom-0 left-0 w-full flex justify-around items-center px-4 py-3 pb-safe bg-white border-t border-zinc-100 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] rounded-t-2xl z-50">
        <button className="flex flex-col items-center justify-center text-zinc-400 hover:text-primary-500 transition-colors active:scale-90 duration-150">
          <span className="material-symbols-outlined mb-1">explore</span>
          <span className="text-[11px] font-medium">둘러보기</span>
        </button>
        <button className="flex flex-col items-center justify-center text-zinc-400 hover:text-primary-500 transition-colors active:scale-90 duration-150">
          <span className="material-symbols-outlined mb-1">favorite</span>
          <span className="text-[11px] font-medium">매칭</span>
        </button>
        <button className="flex flex-col items-center justify-center text-primary-600 bg-primary-50 rounded-xl px-3 py-1">
          <span className="material-symbols-outlined mb-1">event</span>
          <span className="text-[11px] font-medium">세션</span>
        </button>
        <button className="flex flex-col items-center justify-center text-zinc-400 hover:text-primary-500 transition-colors active:scale-90 duration-150">
          <span className="material-symbols-outlined mb-1">person</span>
          <span className="text-[11px] font-medium">프로필</span>
        </button>
      </nav>

      <footer className="w-full py-12 mt-auto bg-zinc-50 border-t border-zinc-200 text-sm hidden md:block">
        <div className="max-w-container-max mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-lg font-bold text-primary-600 font-display-lg">Marry Go Round</div>
          <div className="flex gap-6 font-label-md">
            <a className="text-zinc-500 hover:text-primary-500 hover:underline decoration-primary-300 underline-offset-4 transition-all duration-300" href="#">안전 가이드</a>
            <a className="text-zinc-500 hover:text-primary-500 hover:underline decoration-primary-300 underline-offset-4 transition-all duration-300" href="#">개인정보처리방침</a>
            <a className="text-zinc-500 hover:text-primary-500 hover:underline decoration-primary-300 underline-offset-4 transition-all duration-300" href="#">이용약관</a>
            <a className="text-zinc-500 hover:text-primary-500 hover:underline decoration-primary-300 underline-offset-4 transition-all duration-300" href="#">고객센터</a>
          </div>
        </div>
      </footer>
    </>
  );
}
