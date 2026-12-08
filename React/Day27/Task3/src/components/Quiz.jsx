import { useState } from "react";

const Quiz = () => {

    const questions = [

        {
            question: "What is React?",
            options: ["Library", "Framework", "Language", "Database"],
            answer: "Library"
        },

        {
            question: "Which hook is used to manage state?",
            options: ["useEffect", "useState", "useMemo", "useRef"],
            answer: "useState"
        },

        {
            question: "Which method is used to render lists in React?",
            options: ["filter()", "find()", "map()", "reduce()"],
            answer: "map()"
        },

        {
            question: "What is JSX?",
            options: ["JavaScript XML", "Java Syntax", "JSON XML", "JavaScript Extension"],
            answer: "JavaScript XML"
        },

        {
            question: "Which hook is used for side effects?",
            options: ["useState", "useMemo", "useEffect", "useContext"],
            answer: "useEffect"
        }

    ];

    const [selectedAnswers, setSelectedAnswers] = useState({});

    const [submitted, setSubmitted] = useState(false);

    const handleAnswer = (index, option) => {

        setSelectedAnswers({

            ...selectedAnswers,

            [index]: option

        });

    };

    const handleSubmit = () => {

        setSubmitted(true);

    };

    const score = questions.filter((item, index) =>

        item.answer === selectedAnswers[index]

    ).length;

    const handleRestart = () => {

        setSelectedAnswers({});

        setSubmitted(false);

    };

    return (

        <>

            <h2>React Quiz</h2>

            {questions.map((item, index) => (

                <div key={index}>

                    <h3>{index + 1}. {item.question}</h3>

                    {item.options.map((option, i) => (

                        <div key={i}>

                            <label>

                                <input

                                    type="radio"

                                    name={`question-${index}`}

                                    value={option}

                                    checked={selectedAnswers[index] === option}

                                    disabled={submitted}

                                    onChange={() => handleAnswer(index, option)}

                                />

                                {option}

                            </label>

                        </div>

                    ))}

                    <br />

                </div>

            ))}

            {!submitted ? (

                <button onClick={handleSubmit}>
                    Submit Quiz
                </button>

            ) : (

                <>

                    <h2>Your Score: {score}/{questions.length}</h2>

                    <button onClick={handleRestart}>
                        Restart Quiz
                    </button>

                </>

            )}

        </>

    );

};

export default Quiz;