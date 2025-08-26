'use client';

import React from 'react';
import { Question } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Brain, CheckCircle, XCircle, Target } from 'lucide-react';
import { cn } from '@/lib/utils';

interface QuestionCardProps {
    question: Question;
    onAnswerSelect: (questionId: number, answerIndex: number) => void;
    selectedAnswer?: number;
    showAnswer?: boolean;
    isAnswered: boolean;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
    question,
    onAnswerSelect,
    selectedAnswer,
    showAnswer = false,
    isAnswered
}) => {
    const handleOptionClick = (optionIndex: number) => {
        if (isAnswered) return;
        onAnswerSelect(question.id, optionIndex);
    };

    const getOptionStyle = (optionIndex: number) => {
        if (!showAnswer && !isAnswered) {
            return selectedAnswer === optionIndex
                ? 'bg-blue-100 border-blue-400 font-semibold'
                : 'bg-gray-50 hover:bg-blue-50';
        }

        if (showAnswer) {
            if (optionIndex === question.correctAnswer) {
                return 'bg-green-100 border-green-400 text-green-800 font-semibold';
            }
            if (selectedAnswer === optionIndex && optionIndex !== question.correctAnswer) {
                return 'bg-red-100 border-red-400 text-red-800 font-semibold';
            }
        }

        return 'bg-gray-50';
    };

    return (
        <Card className="w-full shadow-lg border-l-4 border-blue-500">
            <CardHeader>
                <CardTitle className="flex items-center justify-between">
                    <div className="flex text-blue-800 items-center">
                        <Brain className="mr-2 text-blue-700 " size={24} />
                        Question {question.id}
                    </div>
                    <div className="flex items-center space-x-2">
                        {isAnswered && (
                            selectedAnswer === question.correctAnswer ? (
                                <CheckCircle className="text-green-600" size={20} />
                            ) : (
                                <XCircle className="text-red-600" size={20} />
                            )
                        )}
                    </div>
                </CardTitle>
            </CardHeader>

            <CardContent>
                <div className="mb-6">
                    <p className="text-gray-700 leading-relaxed mb-4 text-lg">
                        {question.question}
                    </p>
                    {question.premises && (
                        <div className="bg-blue-50 p-4 rounded-lg mb-4 border-l-4 border-blue-200">
                            <p className="font-semibold text-blue-800 mb-2">Premises:</p>
                            {question.premises.map((premise, index) => (
                                <p key={index} className="text-blue-700 ml-2">• {premise}</p>
                            ))}
                        </div>
                    )}
                </div>

                <div className="space-y-3 mb-6">
                    {question.options.map((option, index) => (
                        <div
                            key={index}
                            onClick={() => handleOptionClick(index)}
                            className={cn(
                                "p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 transform hover:scale-[1.02]",
                                getOptionStyle(index)
                            )}
                        >
                            <span className="font-medium text-blue-700">
                                {String.fromCharCode(65 + index)} {option}
                            </span>
                        </div>
                    ))}
                </div>

                {isAnswered && (
                    <div className="text-center mb-4">
                        <Button
                            onClick={() => {/* Toggle show answer logic */ }}
                            variant="default"
                            size="lg"
                        >
                            {showAnswer ? 'Hide Answer' : 'Show Answer'}
                        </Button>
                    </div>
                )}

                {showAnswer && (
                    <div className="mt-6 p-4 bg-green-50 rounded-lg border-l-4 border-green-400">
                        <div className="flex items-start">
                            <Target className="text-green-600 mr-2 mt-1" size={20} />
                            <div>
                                <p className="font-bold text-green-800 mb-2">
                                    Correct Answer: {String.fromCharCode(65 + question.correctAnswer)} {question.options[question.correctAnswer]}
                                </p>
                                <p className="text-green-700">{question.explanation}</p>
                            </div>
                        </div>
                    </div>
                )}
            </CardContent>
        </Card>
    );
};