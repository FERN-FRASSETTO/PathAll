import React, { useState } from 'react';

const Quiz = () => {
    const [score, setScore] = useState(0);
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [showScore, setShowScore] = useState(false);

    const questions = [
        {
            question: "What is the basic unit of life?",
            options: ["Cell", "Tissue", "Organ", "Organism"],
            answer: "Cell"
        },
        {
            question: "Which process describes the formation of an embryo?",
            options: ["Mitosis", "Meiosis", "Fertilization", "Gastrulation"],
            answer: "Fertilization"
        },
        {
            question: "What type of tissue connects different parts of the body?",
            options: ["Epithelial", "Muscle", "Nervous", "Connective"],
            answer: "Connective"
        },
        {
            question: "Which of the following is a characteristic of cancer cells?",
            options: ["Controlled growth", "Apoptosis", "Uncontrolled division", "Differentiation"],
            answer: "Uncontrolled division"
        }
    ];

    const handleAnswerOptionClick = (answer) => {
        if (answer === questions[currentQuestion].answer) {
            setScore(score + 1);
        }

        const nextQuestion = currentQuestion + 1;
        if (nextQuestion < questions.length) {
            setCurrentQuestion(nextQuestion);
        } else {
            setShowScore(true);
        }
    };

    return (
        <div className="quiz-container">
            {showScore ? (
                <div className="score-section">
                    You scored {score} out of {questions.length}
                </div>
            ) : (
                <>
                    <div className="question-section">
                        <div className="question-count">
                            Question {currentQuestion + 1} of {questions.length}
                        </div>
                        <div className="question-text">{questions[currentQuestion].question}</div>
                    </div>
                    <div className="answer-section">
                        {questions[currentQuestion].options.map((option, index) => (
                            <button key={index} onClick={() => handleAnswerOptionClick(option)}>
                                {option}
                            </button>
                        ))}
                    </div>
                </>
            )}
        </div>
    );
};

export default Quiz;