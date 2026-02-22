'use client';

import { useState, useEffect } from 'react';

interface RestTimerProps {
  restTime: number; // in seconds
  exerciseName: string;
  currentSet: number;
  totalSets: number;
  onComplete: () => void;
  onBack: () => void;
}

export default function RestTimer({
  restTime,
  exerciseName,
  currentSet,
  totalSets,
  onComplete,
  onBack,
}: RestTimerProps) {
  const [timeLeft, setTimeLeft] = useState(restTime);
  const [isRunning, setIsRunning] = useState(true);

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            setIsRunning(false);
            // Play sound
            playBeep();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isRunning, timeLeft]);

  const playBeep = () => {
    // Create a simple beep sound
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.frequency.value = 800;
    oscillator.type = 'sine';

    gain.gain.setValueAtTime(0.3, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.5);
  };

  const handleSkip = () => {
    onComplete();
  };

  const toggleTimer = () => {
    setIsRunning(!isRunning);
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const displayTime = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  const progress = ((restTime - timeLeft) / restTime) * 100;

  return (
    <div className="min-h-screen p-6 flex flex-col items-center justify-center bg-gradient-to-br from-primary to-primary-dark">
      <div className="absolute top-6 left-6">
        <button
          onClick={onBack}
          className="text-white text-lg font-semibold"
        >
          ← Exit
        </button>
      </div>

      <div className="text-center mb-12">
        <p className="text-white text-opacity-80 text-lg mb-2">Rest time</p>
        <p className="text-white text-lg font-semibold">{exerciseName}</p>
        <p className="text-white text-opacity-70 text-sm">
          Set {currentSet} of {totalSets}
        </p>
      </div>

      <div className="relative w-64 h-64 mb-12">
        {/* Circular progress */}
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="3"
          />
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="white"
            strokeWidth="3"
            strokeDasharray={`${(progress / 100) * 283} 283`}
            style={{ transition: 'stroke-dasharray 1s linear' }}
          />
        </svg>

        {/* Center time display */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <p className="text-6xl font-bold text-white font-mono">{displayTime}</p>
          <p className="text-white text-opacity-80 text-sm mt-2">
            {timeLeft === 0 ? '✓ Ready!' : 'Rest'}
          </p>
        </div>
      </div>

      <div className="w-full max-w-md space-y-3">
        {timeLeft > 0 ? (
          <button
            onClick={toggleTimer}
            className="w-full py-4 bg-white text-primary font-bold rounded-full text-lg"
          >
            {isRunning ? '⏸ Pause' : '▶ Resume'}
          </button>
        ) : (
          <button
            onClick={onComplete}
            className="w-full py-4 bg-white text-primary font-bold rounded-full text-lg"
          >
            Next Set →
          </button>
        )}

        <button
          onClick={handleSkip}
          className="w-full py-3 bg-white bg-opacity-20 text-white font-semibold rounded-full"
        >
          Skip Rest
        </button>

        <button
          onClick={onBack}
          className="w-full py-3 text-white font-semibold text-opacity-70"
        >
          Exit
        </button>
      </div>

      {/* Quick adjust buttons */}
      <div className="mt-12 space-y-3 w-full max-w-md">
        <p className="text-white text-opacity-70 text-center text-sm">Quick adjust</p>
        <div className="flex gap-2 justify-center">
          <button
            onClick={() => setTimeLeft(Math.max(0, timeLeft - 15))}
            className="px-6 py-2 bg-white bg-opacity-20 text-white rounded-full font-semibold text-sm"
          >
            -15s
          </button>
          <button
            onClick={() => setTimeLeft(restTime)}
            className="px-6 py-2 bg-white bg-opacity-20 text-white rounded-full font-semibold text-sm"
          >
            Reset
          </button>
          <button
            onClick={() => setTimeLeft(timeLeft + 15)}
            className="px-6 py-2 bg-white bg-opacity-20 text-white rounded-full font-semibold text-sm"
          >
            +15s
          </button>
        </div>
      </div>
    </div>
  );
}
