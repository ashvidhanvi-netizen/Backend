import { useState, lazy, Suspense } from "react";

const Quiz = lazy(() => import("./components/Quiz"));

const App = () => {

    const [startQuiz, setStartQuiz] = useState(false);

    return (
        <>

            <h1>React Lazy Loading Quiz</h1>

            {!startQuiz && (

                <button onClick={() => setStartQuiz(true)}>
                    Start Quiz
                </button>

            )}

            {startQuiz && (

                <Suspense fallback={<h2>Loading quiz...</h2>}>

                    <Quiz />

                </Suspense>

            )}

        </>
    );

};

export default App;