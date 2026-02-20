import * as React from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { useQuizStore } from '../store/useQuizStore';
import { quizQuestions } from '../data/quizData';
import { QuestionCard } from '../components/quiz/QuestionCard';
import { OptionButton } from '../components/quiz/OptionButton';
import { ProgressBar } from '../components/quiz/ProgressBar';

export const Quiz: React.FC = () => {
  const navigate = useNavigate();
  const { currentQuestionIndex, answerQuestion, nextQuestion, isFinished } = useQuizStore();

  React.useEffect(() => {
    if (isFinished) {
      navigate('/result');
    }
  }, [isFinished, navigate]);

  const currentQuestion = quizQuestions[currentQuestionIndex];

  const handleOptionClick = (type: string) => {
    answerQuestion(currentQuestion.id, type);
    nextQuestion();
  };

  if (!currentQuestion) return null;

  return (
    <div className="w-full max-w-3xl mx-auto">
      <div className="mb-8 flex justify-between items-center text-sm text-gray-400">
        <span>Question {currentQuestionIndex + 1} of {quizQuestions.length}</span>
        <span>{Math.round(((currentQuestionIndex + 1) / quizQuestions.length) * 100)}% Completed</span>
      </div>

      <ProgressBar current={currentQuestionIndex} total={quizQuestions.length} />

      <AnimatePresence mode="wait">
        <QuestionCard
          key={currentQuestion.id}
          question={currentQuestion.question}
        >
          {currentQuestion.options.map((option, index) => (
            <OptionButton
              key={index}
              text={option.text}
              onClick={() => handleOptionClick(option.type)}
            />
          ))}
        </QuestionCard>
      </AnimatePresence>
    </div>
  );
};
