import { useEffect } from 'react';

interface SignupSuccessPageProps {
  onStart: () => void;
}

export function SignupSuccessPage({ onStart }: SignupSuccessPageProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onStart();
    }, 10000);
    return () => clearTimeout(timer);
  }, [onStart]);

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 text-center relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
      <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>

      <div className="relative z-10 max-w-md w-full flex flex-col items-center animate-in zoom-in-95 duration-700 fade-in slide-in-from-bottom-8">
        <div className="w-24 h-24 bg-primary-50 border-4 border-white rounded-full flex items-center justify-center mb-8 shadow-xl shadow-primary-500/20">
          <span className="material-symbols-outlined text-primary-600 text-5xl">celebration</span>
        </div>
        <h1 className="font-display-md text-3xl font-bold text-zinc-900 mb-4 break-keep">
          회원가입이 성공적으로<br />완료되었습니다!
        </h1>
        <p className="font-body-lg text-zinc-600 mb-12 break-keep">
          이제 새로운 인연을 만날 준비가 모두 끝났어요.
        </p>
        <button
          onClick={onStart}
          className="w-full py-4 bg-primary-600 text-white font-label-lg rounded-2xl hover:bg-primary-700 transition-all shadow-lg shadow-primary-600/30 active:scale-[0.98]"
        >
          서비스 시작하기
        </button>
      </div>
    </div>
  );
}
