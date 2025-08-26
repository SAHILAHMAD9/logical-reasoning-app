import { Question } from '@/types';

export const questions: Question[] = [
    {
        id: 1,
        question: "Which conclusion can be definitively drawn?",
        premises: [
            "All managers are leaders",
            "Some leaders are creative",
            "John is a manager"
        ],
        options: [
            "John is creative",
            "John is a leader",
            "All leaders are managers",
            "Some managers are creative"
        ],
        correctAnswer: 1,
        explanation: "Since all managers are leaders and John is a manager, John must be a leader. We cannot conclude John is creative (only some leaders are creative), and we cannot reverse the first premise."
    },
    {
        id: 2,
        question: "Which statement is necessarily true?",
        premises: [
            "No cats are dogs",
            "Some pets are cats",
            "All dogs are animals"
        ],
        options: [
            "Some pets are not dogs",
            "All animals are dogs",
            "No pets are animals",
            "Some cats are animals"
        ],
        correctAnswer: 0,
        explanation: "Since some pets are cats and no cats are dogs, it follows that some pets (the cats) are not dogs."
    },
    {
        id: 3,
        question: "What comes next in this sequence? 2, 6, 12, 20, 30, ?",
        options: [
            "38",
            "40",
            "42",
            "44"
        ],
        correctAnswer: 2,
        explanation: "Pattern: n(n+1) where n starts at 1. 1×2=2, 2×3=6, 3×4=12, 4×5=20, 5×6=30, 6×7=42"
    },
    {
        id: 4,
        question: "Letter sequence: A, D, G, J, M, ?",
        options: [
            "N",
            "O",
            "P",
            "Q"
        ],
        correctAnswer: 2,
        explanation: "Each letter advances by 3 positions in the alphabet: A(1) → D(4) → G(7) → J(10) → M(13) → P(16)"
    },
    {
        id: 5,
        question: "What is the seating order from left to right?",
        premises: [
            "Alice is not at either end",
            "Bob is to the right of Charlie",
            "David is at one end",
            "Charlie is not next to David"
        ],
        options: [
            "David, Alice, Charlie, Bob",
            "Charlie, Alice, Bob, David",
            "David, Charlie, Alice, Bob",
            "Bob, Alice, Charlie, David"
        ],
        correctAnswer: 1,
        explanation: "Working through constraints: David at end, Charlie not next to David, Alice not at ends, Bob right of Charlie."
    },
    {
        id: 6,
        question: "Only one statement is true. Where is the treasure?",
        premises: [
            'Box A: "The treasure is in Box B"',
            'Box B: "The treasure is not in Box A"',
            'Box C: "The treasure is in this box"'
        ],
        options: [
            "Box A",
            "Box B",
            "Box C",
            "Cannot be determined"
        ],
        correctAnswer: 0,
        explanation: "If treasure is in A: only B's statement 'treasure is not in A' would be false, making A and C's statements true. But only one can be true, so working backwards, treasure must be in A."
    },
    {
        id: 7,
        question: "Given: If it rains, then the game is cancelled. Fact: The game was not cancelled. What can we conclude?",
        options: [
            "It rained",
            "It did not rain",
            "The game happened",
            "Both B and C"
        ],
        correctAnswer: 1,
        explanation: "This uses modus tollens: If P then Q. Not Q. Therefore, not P. Since the game wasn't cancelled, it couldn't have rained."
    },
    {
        id: 8,
        question: "Statement: 'All successful students study regularly.' Which is logically equivalent?",
        options: [
            "All students who study regularly are successful",
            "If a student doesn't study regularly, they won't be successful",
            "Some successful students study regularly",
            "Students must study regularly to be successful"
        ],
        correctAnswer: 1,
        explanation: "The contrapositive of 'All A are B' is 'All non-B are non-A' or 'If not B, then not A.'"
    },
    {
        id: 9,
        question: "If Emma is 2nd in line, what position is Frank?",
        premises: [
            "Exactly 3 people are between Emma and Frank",
            "Greg is immediately after Helen",
            "Ivan is somewhere before Julia",
            "Helen is not first or last"
        ],
        options: [
            "5th",
            "6th",
            "1st",
            "Either A or B"
        ],
        correctAnswer: 1,
        explanation: "If Emma is 2nd and there are exactly 3 people between Emma and Frank, Frank must be 6th (positions 3, 4, 5 are between them)."
    },
    {
        id: 10,
        question: "What weakens this argument most? 'Company profits increased 20% after implementing flexible work hours. Therefore, flexible work hours increase profits.'",
        options: [
            "Some companies with flexible hours have lower profits",
            "The company launched a major product the same quarter",
            "Employee satisfaction increased with flexible hours",
            "Other companies should adopt flexible hours"
        ],
        correctAnswer: 1,
        explanation: "This provides an alternative explanation for the profit increase, weakening the causal claim about flexible hours."
    },
    {
        id: 11,
        question: "Three logicians walk into a bar. The bartender asks: 'Does everyone want a beer?' First logician: 'I don't know' Second logician: 'I don't know' Third logician: 'Yes' What can we conclude?",
        options: [
            "All three want beer",
            "Only the third wants beer",
            "At least two want beer",
            "The question cannot be answered logically"
        ],
        correctAnswer: 0,
        explanation: "Each logician knows their own preference. If either of the first two didn't want beer, they could answer 'No' to 'Does everyone want beer?' Since they said 'I don't know,' they must want beer but be unsure about others. The third, hearing this, knows all want beer and can answer 'Yes.'"
    },
    {
        id: 12,
        question: "Which assumption is required for this conclusion? 'Students who take notes by hand remember information better than those who type notes.'",
        options: [
            "Handwriting is slower than typing",
            "The study controlled for other variables",
            "All students prefer handwritten notes",
            "Memory is the only measure of learning"
        ],
        correctAnswer: 1,
        explanation: "For the conclusion to be valid, we must assume other factors that could affect memory weren't responsible for the difference."
    }
];

export const getRandomQuestions = (count: number): Question[] => {
    const shuffled = [...questions].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
};

export const getQuestionById = (id: number): Question | undefined => {
    return questions.find(q => q.id === id);
};

export const getAllQuestions = (): Question[] => {
    return questions;
};
