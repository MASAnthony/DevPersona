import { create } from 'zustand';
import { quizQuestions } from '../data/quizData';

interface QuizState {
    currentQuestionIndex: number;
    answers: Record<number, string>;
    isFinished: boolean;
    score: Record<string, number>;

    answerQuestion: (questionId: number, type: string) => void;
    nextQuestion: () => void;
    restartQuiz: () => void;
    calculateResult: () => string;
}

export const useQuizStore = create<QuizState>((set, get) => ({
    currentQuestionIndex: 0,
    answers: {},
    isFinished: false,
    score: {},

    answerQuestion: (questionId, type) => {
        set((state) => {
            const newScore = { ...state.score };
            newScore[type] = (newScore[type] || 0) + 1;
            return {
                answers: { ...state.answers, [questionId]: type },
                score: newScore
            };
        });
    },

    nextQuestion: () => {
        set((state) => {
            if (state.currentQuestionIndex < quizQuestions.length - 1) {
                return { currentQuestionIndex: state.currentQuestionIndex + 1 };
            } else {
                return { isFinished: true };
            }
        });
    },

    restartQuiz: () => {
        set({
            currentQuestionIndex: 0,
            answers: {},
            isFinished: false,
            score: {}
        });
    },

    calculateResult: () => {
        const { score } = get();
        if (Object.keys(score).length === 0) return 'Analytical'; // Default

        return Object.keys(score).reduce((a, b) => score[a] > score[b] ? a : b);
    }
}));
