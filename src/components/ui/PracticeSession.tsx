'use client';

import React from 'react';
import { Question } from '@/types';
import { QuestionCard } from './QuestionCard';
// import { Timer } from './Timer';
// import { TipsCard } from './TipsCard';
import { usePracticeSession } from '@/hooks/usePractiseSession';
import { useTimer } from '@/hooks/useTimer';
import { Brain } from 'lucide-react';
import { Progress } from './Progress';

interface PracticeSessionProps {
    questions: Question[];
}

export const PracticeSession: React.FC<PracticeSessionProps> = ({ questions }) => {
    const {
        session,
        answers,
        showAnswers,
        completedQuestions,
        totalQuestions,
        submitAnswer,
        toggleShowAnswer
    } = usePracticeSession(questions);

    const { seconds } = useTimer();

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
            <div className="container mx-auto px-4 py-8 max-w-4xl">
                {/* Header */}
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-bold text-gray-800 mb-4 flex items-center justify-center">
                        <Brain className="mr-3 text-blue-600" size={40} />
                        Logical Reasoning Practice
                    </h1>
                    <p className="text-gray-600 text-lg">
                        Master your interview preparation with interactive practice questions
                    </p>
                </div>

                {/* Timer */}
                {/* <Timer
                    seconds={seconds}
                    completedQuestions={completedQuestions}
                    totalQuestions={totalQuestions}
                /> */}
                {/* Progress Summary */}
                {completedQuestions > 0 && (
                    <Progress
                        value={completedQuestions}
                        max={totalQuestions} />
                )}
                {/* Tips Card */}
                {/* <TipsCard /> */}

                {/* Questions */}
                <div className="space-y-6">
                    {questions.map(question => (
                        <div key={question.id}>
                            <QuestionCard
                                question={question}
                                onAnswerSelect={submitAnswer}
                                selectedAnswer={answers[question.id]}
                                showAnswer={showAnswers[question.id]}
                                isAnswered={answers.hasOwnProperty(question.id)}
                            />
                        </div>
                    ))}
                </div>

                
            </div>
        </div>
    );
};