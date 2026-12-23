import { useState } from 'react';

const ChangeWord = () => {

    const [word, setWord] = useState("React");

    const handleClick = () => {

        setWord("Node");

    };

    return (

        <div className="text-center p-10">

            <h1 className="text-2xl font-bold">
                Change Word
            </h1>

            <h2 className="text-3xl mt-5">
                {word}
            </h2>

            <button
                onClick={handleClick}
                className="bg-purple-500 text-white p-3 mt-5 rounded">

                Change Word

            </button>

        </div>
    );
};

export default ChangeWord;