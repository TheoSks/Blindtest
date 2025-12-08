'use client';

import { useGameStore } from '@/store/gameStore';

export default function Score() {
  const { score, currentRound, totalRounds } = useGameStore();

  return (
    <div className="flex items-center justify-between w-full max-w-md mx-auto">
      <div className="flex items-center gap-2">
        <span className="text-gray-400 text-sm">Question</span>
        <span className="text-white font-bold">
          {currentRound}/{totalRounds}
        </span>
      </div>

      <div className="flex items-center gap-2">
        <span className="text-gray-400 text-sm">Score</span>
        <span className="text-white font-bold bg-gradient-to-r from-purple-600 to-pink-600 px-3 py-1 rounded-full">
          {score}
        </span>
      </div>
    </div>
  );
}
