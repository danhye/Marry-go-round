import { Clock, CheckCircle, XCircle } from 'lucide-react';

interface CountdownTimerProps {
  sessionStartTime: Date;
  currentTime: Date;
  statusMessage: string;
  entryStatus: 'before' | 'open' | 'closed';
}

export function CountdownTimer({
  sessionStartTime,
  currentTime,
  statusMessage,
  entryStatus,
}: CountdownTimerProps) {
  const getTimeRemaining = () => {
    const diff = sessionStartTime.getTime() - currentTime.getTime();
    if (diff <= 0) return { minutes: 0, seconds: 0 };

    const minutes = Math.floor(diff / 1000 / 60);
    const seconds = Math.floor((diff / 1000) % 60);
    return { minutes, seconds };
  };

  const { minutes, seconds } = getTimeRemaining();

  const getStatusIcon = () => {
    switch (entryStatus) {
      case 'before':
        return <Clock className="w-5 h-5 text-yellow-400" />;
      case 'open':
        return <CheckCircle className="w-5 h-5 text-green-400" />;
      case 'closed':
        return <XCircle className="w-5 h-5 text-red-400" />;
    }
  };

  const getStatusColor = () => {
    switch (entryStatus) {
      case 'before':
        return 'text-yellow-400';
      case 'open':
        return 'text-green-400';
      case 'closed':
        return 'text-red-400';
    }
  };

  return (
    <div className="flex items-center justify-between max-w-6xl mx-auto">
      <div className="flex items-center gap-3">
        {getStatusIcon()}
        <div>
          <h2 className="text-white">비디오 대기실</h2>
          <p className={`text-sm ${getStatusColor()}`}>{statusMessage}</p>
        </div>
      </div>

      <div className="text-right">
        <p className="text-gray-400 text-sm mb-1">세션 시작까지</p>
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-gray-400" />
          <span className="text-white text-2xl font-mono">
            {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
          </span>
        </div>
      </div>
    </div>
  );
}
