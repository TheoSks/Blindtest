import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Track {
  id: number;
  title: string;
  artist: string;
  preview: string;
}

interface GameState {
  currentRound: number;
  score: number;
  totalRounds: number;
  currentTrack: Track | null;
  choices: string[];
  answerStatus: 'correct' | 'wrong' | null;
  isPlaying: boolean;
  isLoading: boolean;
  gameStarted: boolean;
  gameEnded: boolean;
  highScore: number;

  // Actions
  startGame: () => void;
  setCurrentTrack: (track: Track) => void;
  setChoices: (choices: string[]) => void;
  checkAnswer: (answer: string) => boolean;
  nextRound: () => void;
  resetGame: () => void;
  setIsPlaying: (playing: boolean) => void;
  setIsLoading: (loading: boolean) => void;
  endGame: () => void;
}

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      currentRound: 1,
      score: 0,
      totalRounds: 10,
      currentTrack: null,
      choices: [],
      answerStatus: null,
      isPlaying: false,
      isLoading: false,
      gameStarted: false,
      gameEnded: false,
      highScore: 0,

      startGame: () => set({
        currentRound: 1,
        score: 0,
        currentTrack: null,
        choices: [],
        answerStatus: null,
        isPlaying: false,
        isLoading: true,
        gameStarted: true,
        gameEnded: false,
      }),

      setCurrentTrack: (track) => set({ currentTrack: track }),

      setChoices: (choices) => set({ choices }),

      checkAnswer: (answer) => {
        const { currentTrack, score } = get();
        const isCorrect = currentTrack?.title === answer;

        set({
          answerStatus: isCorrect ? 'correct' : 'wrong',
          score: isCorrect ? score + 1 : score,
          isPlaying: false,
        });

        return isCorrect;
      },

      nextRound: () => {
        const { currentRound, totalRounds } = get();

        if (currentRound >= totalRounds) {
          get().endGame();
        } else {
          set({
            currentRound: currentRound + 1,
            currentTrack: null,
            choices: [],
            answerStatus: null,
            isPlaying: false,
            isLoading: true,
          });
        }
      },

      resetGame: () => set({
        currentRound: 1,
        score: 0,
        currentTrack: null,
        choices: [],
        answerStatus: null,
        isPlaying: false,
        isLoading: false,
        gameStarted: false,
        gameEnded: false,
      }),

      setIsPlaying: (playing) => set({ isPlaying: playing }),

      setIsLoading: (loading) => set({ isLoading: loading }),

      endGame: () => {
        const { score, highScore } = get();
        const newHighScore = score > highScore ? score : highScore;

        set({
          gameEnded: true,
          gameStarted: false,
          highScore: newHighScore,
        });
      },
    }),
    {
      name: 'musicquiz-storage',
      partialize: (state) => ({ highScore: state.highScore }),
    }
  )
);
