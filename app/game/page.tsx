'use client';

import { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useGameStore, Track } from '@/store/gameStore';
import AudioPlayer from '@/components/AudioPlayer';
import AnswerButton from '@/components/AnswerButton';
import Score from '@/components/Score';
import Loader from '@/components/Loader';
import Timer from '@/components/Timer';

function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export default function GamePage() {
  const router = useRouter();
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [timerRunning, setTimerRunning] = useState(false);

  const {
    currentRound,
    totalRounds,
    currentTrack,
    choices,
    answerStatus,
    isLoading,
    gameEnded,
    startGame,
    setCurrentTrack,
    setChoices,
    checkAnswer,
    nextRound,
    setIsLoading,
  } = useGameStore();

  const loadQuestion = useCallback(async () => {
    setIsLoading(true);
    setSelectedAnswer(null);
    setTimerRunning(false);

    try {
      const response = await fetch('/api/deezer');
      const tracks: Track[] = await response.json();

      if (!tracks || tracks.length < 4) {
        throw new Error('Not enough tracks');
      }

      // Select random track as correct answer
      const correctTrack = tracks[0];
      setCurrentTrack(correctTrack);

      // Get 3 wrong answers from remaining tracks
      const wrongAnswers = tracks
        .slice(1, 4)
        .map((t) => t.title);

      // Shuffle all choices
      const allChoices = shuffleArray([correctTrack.title, ...wrongAnswers]);
      setChoices(allChoices);

      setIsLoading(false);
      setTimerRunning(true);
    } catch (error) {
      console.error('Error loading question:', error);
      setIsLoading(false);
    }
  }, [setCurrentTrack, setChoices, setIsLoading]);

  useEffect(() => {
    startGame();
  }, [startGame]);

  useEffect(() => {
    if (!isLoading && !currentTrack && !gameEnded) {
      loadQuestion();
    }
  }, [isLoading, currentTrack, gameEnded, loadQuestion]);

  useEffect(() => {
    if (gameEnded) {
      router.push('/result');
    }
  }, [gameEnded, router]);

  const handleAnswer = (answer: string) => {
    if (answerStatus) return;

    setSelectedAnswer(answer);
    setTimerRunning(false);
    checkAnswer(answer);
  };

  const handleTimeout = useCallback(() => {
    if (!answerStatus) {
      setSelectedAnswer('');
      setTimerRunning(false);
      checkAnswer('');
    }
  }, [answerStatus, checkAnswer]);

  const handleNext = () => {
    if (currentRound >= totalRounds) {
      router.push('/result');
    } else {
      nextRound();
      loadQuestion();
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-900 via-purple-900 to-gray-900 flex items-center justify-center">
        <Loader />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-purple-900 to-gray-900 flex flex-col p-4">
      {/* Header */}
      <header className="pt-4 pb-8">
        <Score />
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center gap-8 max-w-md mx-auto w-full">
        {/* Timer */}
        <Timer
          duration={15}
          isRunning={timerRunning && !answerStatus}
          onTimeout={handleTimeout}
        />

        {/* Audio Player */}
        {currentTrack && (
          <div className="w-full">
            <AudioPlayer src={currentTrack.preview} />
          </div>
        )}

        {/* Answer Status */}
        {answerStatus && (
          <div
            className={`text-center p-4 rounded-xl ${
              answerStatus === 'correct'
                ? 'bg-green-600/20 border border-green-500'
                : 'bg-red-600/20 border border-red-500'
            }`}
          >
            <p className={`text-xl font-bold ${
              answerStatus === 'correct' ? 'text-green-400' : 'text-red-400'
            }`}>
              {answerStatus === 'correct' ? 'Correct !' : 'Incorrect !'}
            </p>
            {answerStatus === 'wrong' && currentTrack && (
              <p className="text-gray-300 mt-2">
                La bonne r\u00e9ponse \u00e9tait : <span className="font-semibold">{currentTrack.title}</span>
              </p>
            )}
          </div>
        )}

        {/* Answer Choices */}
        <div className="w-full grid grid-cols-1 gap-3">
          {choices.map((choice, index) => (
            <AnswerButton
              key={index}
              answer={choice}
              correctAnswer={currentTrack?.title || ''}
              isSelected={selectedAnswer === choice}
              isRevealed={!!answerStatus}
              onClick={() => handleAnswer(choice)}
              disabled={!!answerStatus}
            />
          ))}
        </div>

        {/* Next Button */}
        {answerStatus && (
          <button
            onClick={handleNext}
            className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-full hover:scale-105 active:scale-95 transition-transform"
          >
            {currentRound >= totalRounds ? 'Voir les r\u00e9sultats' : 'Question suivante'}
          </button>
        )}
      </main>
    </div>
  );
}
