import * as React from 'react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuizStore } from '../store/useQuizStore';
import { personalityTypes } from '../data/personalityData';
import { ResultCard } from '../components/result/ResultCard';

export const Result: React.FC = () => {
  const navigate = useNavigate();
  const { calculateResult, restartQuiz, isFinished } = useQuizStore();
  const [resultType, setResultType] = useState<string | null>(null);

  useEffect(() => {
    if (!isFinished) {
      navigate('/');
      return;
    }
    const type = calculateResult();
    setResultType(type);
  }, [isFinished, calculateResult, navigate]);

  const handleRestart = () => {
    restartQuiz();
    navigate('/');
  };

  if (!resultType || !personalityTypes[resultType]) return null;

  return (
    <div className="w-full max-w-4xl mx-auto">
      <ResultCard
        data={personalityTypes[resultType]}
        onRestart={handleRestart}
      />
    </div>
  );
};
