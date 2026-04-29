import { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';

interface VotingTimerProps {
  duration: number; // in seconds
}

export function VotingTimer({ duration }: VotingTimerProps) {
  const [timeRemaining, setTimeRemaining] = useState(duration);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeRemaining((prev) => Math.max(0, prev - 1));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const minutes = Math.floor(timeRemaining / 60);
  const seconds = timeRemaining % 60;

  const isLowTime = timeRemaining < 60;

  return (
    <div className="flex items-center justify-center gap-3">
      <Clock
        className={`w-6 h-6 ${isLowTime ? 'text-red-500' : 'text-gray-600'}`}
      />
      <div>
        <p className="text-sm text-gray-600">투표 마감까지</p>
        <div
          className={`text-2xl font-mono ${
            isLowTime ? 'text-red-500 animate-pulse' : 'text-gray-900'
          }`}
        >
          {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
        </div>
      </div>
    </div>
  );
}
