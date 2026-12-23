import { useState } from 'react';

const Counter = () => {

    const [count, setCount] = useState(0);

    const increment = () => {
        setCount(count + 1);
    };

    const decrement = () => {
        setCount(count - 1);
    };

    const reset = () => {
        setCount(0);
    };

    return (

        <div className="text-center p-10">

            <h1 className="text-2xl font-bold">
                Counter Application
            </h1>

            <h2 className="text-3xl mt-5">
                {count}
            </h2>

            <div className="flex justify-center gap-5 mt-5">

                <button
                    onClick={increment}
                    className="bg-green-500 text-white p-3 rounded">

                    Increment

                </button>

                <button
                    onClick={decrement}
                    className="bg-red-500 text-white p-3 rounded">

                    Decrement

                </button>

                <button
                    onClick={reset}
                    className="bg-blue-500 text-white p-3 rounded">

                    Reset

                </button>

            </div>

        </div>
    );
};

export default Counter;