'use client';

import { useState, useEffect, useRef } from 'react';

export const useTimer = (autoStart: boolean = true) => {
    const [seconds, setSeconds] = useState(0);
    const [isRunning, setIsRunning] = useState(autoStart);
    const intervalRef = useRef<NodeJS.Timeout | null>(null);

    useEffect(() => {
        if (isRunning) {
            intervalRef.current = setInterval(() => {
                setSeconds(prevSeconds => prevSeconds + 1);
            }, 1000);
        } else {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        }

        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        };
    }, [isRunning]);

    const start = () => setIsRunning(true);
    const stop = () => setIsRunning(false);
    const reset = () => {
        setSeconds(0);
        setIsRunning(false);
    };
    const restart = () => {
        setSeconds(0);
        setIsRunning(true);
    };

    return {
        seconds,
        isRunning,
        start,
        stop,
        reset,
        restart
    };
};