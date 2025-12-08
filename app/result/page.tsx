'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useGameStore } from '@/store/gameStore';

export default function ResultPage() {
  const { score, totalRounds, highScore, resetGame } = useGameStore();
  const [isNewHighScore, setIsNewHighScore] = useState(false);

  useEffect(() => {
    if (score === highScore && score > 0) {
      setIsNewHighScore(true);
    }
  }, [score, highScore]);

  const getResultMessage = () => {
    const percentage = (score / totalRounds) * 100;

    if (percentage === 100) return { emoji: '🏆', message: 'Parfait ! Vous êtes un expert !' };
    if (percentage >= 80) return { emoji: '🎉', message: 'Excellent ! Très belle performance !' };
    if (percentage >= 60) return { emoji: '👏', message: 'Bien joué ! Vous connaissez votre musique !' };
    if (percentage >= 40) return { emoji: '💪', message: 'Pas mal ! Continuez à vous entraîner !' };
    if (percentage >= 20) return { emoji: '🎵', message: 'Vous pouvez faire mieux !' };
    return { emoji: '🎧', message: 'Écoutez plus de musique !' };
  };

  const result = getResultMessage();

  const handleReplay = () => {
    resetGame();
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-purple-900 to-gray-900 flex flex-col items-center justify-center p-4">
      <main className="text-center max-w-md w-full">
        {/* New High Score Badge */}
        {isNewHighScore && (
          <div className="mb-6 animate-bounce">
            <span className="px-4 py-2 bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-bold rounded-full text-sm">
              Nouveau record !
            </span>
          </div>
        )}

        {/* Result Emoji */}
        <div className="text-8xl mb-6">{result.emoji}</div>

        {/* Title */}
        <h1 className="text-3xl font-bold text-white mb-4">Partie terminée !</h1>

        {/* Score Display */}
        <div className="mb-8 p-6 bg-gray-800/50 rounded-2xl border border-purple-500/30">
          <p className="text-gray-400 text-sm mb-2">Votre score</p>
          <p className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
            {score}/{totalRounds}
          </p>
          <p className="text-gray-300 mt-4">{result.message}</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="p-4 bg-gray-800/30 rounded-xl border border-gray-700">
            <p className="text-gray-400 text-xs">Bonnes réponses</p>
            <p className="text-2xl font-bold text-green-400">{score}</p>
          </div>
          <div className="p-4 bg-gray-800/30 rounded-xl border border-gray-700">
            <p className="text-gray-400 text-xs">Mauvaises réponses</p>
            <p className="text-2xl font-bold text-red-400">{totalRounds - score}</p>
          </div>
        </div>

        {/* High Score */}
        <div className="mb-8 p-4 bg-gray-800/30 rounded-xl border border-gray-700">
          <p className="text-gray-400 text-sm">Meilleur score</p>
          <p className="text-2xl font-bold text-purple-400">{highScore}/10</p>
        </div>

        {/* Action Buttons */}
        <div className="space-y-4">
          <Link href="/game" onClick={handleReplay}>
            <button className="w-full py-4 px-8 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold text-lg rounded-full hover:scale-105 active:scale-95 transition-transform shadow-lg shadow-purple-500/30">
              Rejouer
            </button>
          </Link>

          <Link href="/">
            <button className="w-full py-4 px-8 bg-gray-800 text-white font-bold text-lg rounded-full border border-gray-700 hover:bg-gray-700 transition-colors">
              Retour à l&apos;accueil
            </button>
          </Link>
        </div>
      </main>
    </div>
  );
}
