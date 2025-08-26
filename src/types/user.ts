export interface User {
  id: string;
  name: string;
  email: string;
  practiceHistory: PracticeSession[];
  totalQuestionsAnswered: number;
  averageAccuracy: number;
}

export interface UserProgress {
  userId: string;
  sessionId: string;
  completedQuestions: number;
  totalQuestions: number;
  currentScore: number;
  timeSpent: number;
}