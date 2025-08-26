import { PracticeSession, UserAnswer } from '@/types';

const STORAGE_KEYS = {
    CURRENT_SESSION: 'logical_reasoning_current_session',
    PRACTICE_HISTORY: 'logical_reasoning_history',
    USER_PROGRESS: 'logical_reasoning_progress'
};

export const saveSessionToStorage = (session: PracticeSession): void => {
    if (typeof window !== 'undefined') {
        localStorage.setItem(STORAGE_KEYS.CURRENT_SESSION, JSON.stringify(session));
    }
};

export const loadSessionFromStorage = (): PracticeSession | null => {
    if (typeof window !== 'undefined') {
        const stored = localStorage.getItem(STORAGE_KEYS.CURRENT_SESSION);
        if (stored) {
            return JSON.parse(stored);
        }
    }
    return null;
};

export const clearCurrentSession = (): void => {
    if (typeof window !== 'undefined') {
        localStorage.removeItem(STORAGE_KEYS.CURRENT_SESSION);
    }
};

export const savePracticeHistory = (sessions: PracticeSession[]): void => {
    if (typeof window !== 'undefined') {
        localStorage.setItem(STORAGE_KEYS.PRACTICE_HISTORY, JSON.stringify(sessions));
    }
};

export const loadPracticeHistory = (): PracticeSession[] => {
    if (typeof window !== 'undefined') {
        const stored = localStorage.getItem(STORAGE_KEYS.PRACTICE_HISTORY);
        if (stored) {
            return JSON.parse(stored);
        }
    }
    return [];
};