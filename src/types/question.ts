export interface Question {
    id: number;
    question: string;
    premises?: string[];
    options: string[];
    correctAnswer: number;
    explanation: string;
}

export interface UserAnswer {
    questionId: number;
    selectedAnswer: number;
    timeSpent: number;
    isCorrect: boolean;
    timestamp: Date;
}

export interface PracticeSession {
    id: string;
    startTime: Date;
    endTime?: Date;
    questions: Question[];
    answers: UserAnswer[];
    score: number;
    accuracy: number;
}