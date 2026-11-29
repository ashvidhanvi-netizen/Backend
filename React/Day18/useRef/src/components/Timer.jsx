import React, { useState, useRef } from 'react';

const Timer = () => {

    const [count, setCount] = useState(0);

    const timerRef = useRef(null);

    const startTimer = () => {

        if (timerRef.current !== null) {
            return;
        }

        timerRef.current = setInterval(() => {

            setCount((prev) => prev + 1);

        }, 1000);

    };

    const stopTimer = () => {

        clearInterval(timerRef.current);

        timerRef.current = null;

    };

    const resetTimer = () => {

        clearInterval(timerRef.current);

        timerRef.current = null;

        setCount(0);

    };

    return (
        <div className="flex flex-col items-center justify-center mt-20">

            <h1 className="text-3xl font-bold mb-5">
                Timer
            </h1>

            <h2 className="text-5xl font-bold mb-5">
                {count}
            </h2>

            <div className="flex gap-4">

                <button onClick={startTimer} className="bg-green-500 text-white p-3 rounded">
                    Start
                </button>

                <button onClick={stopTimer} className="bg-red-500 text-white p-3 rounded">
                    Stop
                </button>

                <button onClick={resetTimer} className="bg-blue-500 text-white p-3 rounded">
                    Reset
                </button>

            </div>

        </div>
    );
};

export default Timer;