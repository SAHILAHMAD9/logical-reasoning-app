import { Metadata } from 'next';
import { PracticeSession } from '@/components/ui/PracticeSession';
import { getRandomQuestions } from '@/data/questions';

export const metadata: Metadata = {
    title: 'Logical Reasoning Practice | Interview Prep',
    description: 'Practice logical reasoning questions for your upcoming interviews',
};

export default function PracticePage() {
    const questions = getRandomQuestions(10);

    return (
        <main className="container mx-auto px-4 py-8">
            <PracticeSession questions={questions} />
        </main>
    );
}