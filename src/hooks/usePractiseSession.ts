'use client';

import { useState, useEffect, useCallback } from 'react';
import { Question, UserAnswer, PracticeSession } from '@/types';
import { calculateAccuracy, calculateScore } from '@/utils/question-helpers';
import { saveSessionToStorage, clearCurrentSession } from '@/utils/storage';

export const usePracticeSession = (questions: Question[]) => {
    const [session, setSession] = useState<PracticeSession | null>(null);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [answers, setAnswers] = useState<{ [questionId: number]: number }>({});
    const [showAnswers, setShowAnswers] = useState<{ [questionId: number]: boolean }>({});
    const [startTime] = useState<Date>(new Date());

    useEffect(() => {
        // Initialize session
        const newSession: PracticeSession = {
            id: `session-${Date.now()}`,
            startTime,
            questions,
            answers: [],
            score: 0,
            accuracy: 0
        };
        setSession(newSession);
        saveSessionToStorage(newSession);
    }, [questions, startTime]);

    const submitAnswer = useCallback((questionId: number, answerIndex: number) => {
        const question = questions.find(q => q.id === questionId);
        if (!question) return;

        const isCorrect = answerIndex === question.correctAnswer;
        const userAnswer: UserAnswer = {
            questionId,
            selectedAnswer: answerIndex,
            timeSpent: Math.floor((Date.now() - startTime.getTime()) / 1000),
            isCorrect,
            timestamp: new Date()
        };

        setAnswers(prev => ({
            ...prev,
            [questionId]: answerIndex
        }));

        // Update session
        setSession(prevSession => {
            if (!prevSession) return null;

            const updatedAnswers = [...prevSession.answers.filter(a => a.questionId !== questionId), userAnswer];
            const accuracy = calculateAccuracy(updatedAnswers);
            const score = calculateScore(updatedAnswers);

            const updatedSession = {
                ...prevSession,
                answers: updatedAnswers,
                accuracy,
                score
            };

            saveSessionToStorage(updatedSession);
            return updatedSession;
        });
    }, [questions, startTime]);

    const toggleShowAnswer = useCallback((questionId: number) => {
        setShowAnswers(prev => ({
            ...prev,
            [questionId]: !prev[questionId]
        }));
    }, []);

    const endSession = useCallback(() => {
        if (session) {
            const endedSession = {
                ...session,
                endTime: new Date()
            };
            setSession(endedSession);
            saveSessionToStorage(endedSession);
        }
    }, [session]);

    const resetSession = useCallback(() => {
        setAnswers({});
        setShowAnswers({});
        setCurrentQuestionIndex(0);
        clearCurrentSession();
    }, []);

    return {
        session,
        currentQuestion: questions[currentQuestionIndex],
        currentQuestionIndex,
        answers,
        showAnswers,
        completedQuestions: Object.keys(answers).length,
        totalQuestions: questions.length,
        submitAnswer,
        toggleShowAnswer,
        endSession,
        resetSession,
        goToQuestion: (index: number) => setCurrentQuestionIndex(index),
        nextQuestion: () => setCurrentQuestionIndex(prev => Math.min(prev + 1, questions.length - 1)),
        previousQuestion: () => setCurrentQuestionIndex(prev => Math.max(prev - 1, 0))
    };
};