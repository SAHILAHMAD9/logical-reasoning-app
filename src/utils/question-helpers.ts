import { Question, UserAnswer } from '@/types';

export const calculateAccuracy = (answers: UserAnswer[]): number => {
    if (answers.length === 0) return 0;
    const correctAnswers = answers.filter(answer => answer.isCorrect).length;
    return Math.round((correctAnswers / answers.length) * 100);
};

export const calculateScore = (answers: UserAnswer[]): number => {
    return answers.reduce((score, answer) => {
        if (answer.isCorrect) {
            // Base points plus time bonus
            const timeBonus = Math.max(0, 120 - answer.timeSpent) / 10;
            return score + 10 + timeBonus;
        }
        return score;
    }, 0);
};

export const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

export const getPerformanceMessage = (accuracy: number): string => {
    if (accuracy >= 90) return "Excellent! You're ready for the interview!";
    if (accuracy >= 80) return "Great job! Keep practicing to perfect your skills.";
    if (accuracy >= 70) return "Good work! Focus on the areas where you struggled.";
    if (accuracy >= 60) return "Making progress! More practice will help improve your score.";
    return "Keep practicing! Focus on understanding the logic behind each answer.";
};

export const shuffleArray = <T>(array: T[]): T[] => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
};