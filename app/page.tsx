'use client';

import Link from 'next/link';
import { useGameStore } from '@/store/gameStore';

export default function Home() {
  const { highScore, resetGame } = useGameStore();

  const handleStartGame = () => {
    resetGame();
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-purple-900 to-gray-900 flex flex-col items-center justify-center p-4">
      <main className="text-center max-w-md w-full">
        {/* Logo / Title */}
        <div className="mb-12">
          <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600 mb-4">
            MusicQuiz
          </h1>
          <p className="text-xl font-semibold text-white mb-2">
            Rap Français
          </p>
          <p className="text-gray-400 text-lg">
            Testez vos connaissances en rap FR !
          </p>
        </div>

        {/* Music Icon Animation */}
        <div className="mb-12 relative">
          <div className="w-32 h-32 mx-auto bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center shadow-lg shadow-purple-500/30">
            <svg
              className="w-16 h-16 text-white"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
            </svg>
          </div>
          {/* Animated rings */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-40 h-40 border-2 border-purple-500/30 rounded-full animate-ping" />
          </div>
        </div>

        {/* High Score */}
        {highScore > 0 && (
          <div className="mb-8 p-4 bg-gray-800/50 rounded-xl border border-purple-500/30">
            <p className="text-gray-400 text-sm">Meilleur score</p>
            <p className="text-2xl font-bold text-purple-400">{highScore}/10</p>
          </div>
        )}

        {/* Start Button */}
        <Link href="/game" onClick={handleStartGame}>
          <button className="w-full py-4 px-8 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold text-lg rounded-full hover:scale-105 active:scale-95 transition-transform shadow-lg shadow-purple-500/30">
            Jouer au Blind Test Rap FR
          </button>
        </Link>

        {/* Rules */}
        <div className="mt-12 text-left p-6 bg-gray-800/30 rounded-xl border border-gray-700">
          <h2 className="text-white font-semibold mb-3">Comment jouer ?</h2>
          <ul className="text-gray-400 text-sm space-y-2">
            <li className="flex items-start gap-2">
              <span className="text-purple-400">1.</span>
              <span>Ecoutez l&apos;extrait musical de 30 secondes</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-purple-400">2.</span>
              <span>Choisissez la bonne r\u00e9ponse parmi les 4 propositions</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-purple-400">3.</span>
              <span>R\u00e9pondez avant la fin du timer pour marquer des points</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-purple-400">4.</span>
              <span>10 questions pour atteindre le meilleur score !</span>
            </li>
          </ul>
        </div>
      </main>
    </div>
  );
}
