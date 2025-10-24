// This file defines TypeScript types and interfaces used throughout the application.

export interface Article {
    id: string;
    title: string;
    content: string;
    category: 'histology' | 'embryology' | 'pathology';
    publishedDate: Date;
}

export interface GlossaryTerm {
    term: string;
    definition: string;
}

export interface QuizQuestion {
    question: string;
    options: string[];
    correctAnswer: string;
}

export interface InteractiveSlide {
    title: string;
    content: string;
    imageUrl?: string;
}