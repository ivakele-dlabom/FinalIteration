export type QuizType = "casual" | "challenge";

export type QuizDetails = {
    title: string;
    quizType: QuizType;
    numberOfQuestions: string;
    description: string;
    openingDay: string;
    closingDay: string;
};

export type NewQuestion = {
    id: string;
    question: string;
    correct: string;
    incorrectAnswers: string[];
};

export type BankQuestion = {
    id: string;
    text: string;
};