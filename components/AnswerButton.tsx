'use client';

interface AnswerButtonProps {
  answer: string;
  correctAnswer: string;
  isSelected: boolean;
  isRevealed: boolean;
  onClick: () => void;
  disabled: boolean;
}

export default function AnswerButton({
  answer,
  correctAnswer,
  isSelected,
  isRevealed,
  onClick,
  disabled,
}: AnswerButtonProps) {
  const isCorrect = answer === correctAnswer;

  const getButtonStyles = () => {
    if (isRevealed) {
      if (isCorrect) {
        return 'bg-green-600 border-green-400 text-white';
      }
      if (isSelected && !isCorrect) {
        return 'bg-red-600 border-red-400 text-white';
      }
      return 'bg-gray-700 border-gray-600 text-gray-400 opacity-50';
    }

    return 'bg-gray-800 border-gray-600 text-white hover:bg-gray-700 hover:border-purple-500';
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`w-full p-4 rounded-xl border-2 transition-all duration-200 text-left font-medium ${getButtonStyles()} ${
        disabled && !isRevealed ? 'cursor-not-allowed opacity-50' : ''
      }`}
    >
      <span className="line-clamp-2">{answer}</span>
    </button>
  );
}
