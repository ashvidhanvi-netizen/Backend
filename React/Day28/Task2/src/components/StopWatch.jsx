import { useState, useEffect } from "react";

const Stopwatch = () => {

    const [seconds, setSeconds] = useState(0);

    const [isRunning, setIsRunning] = useState(false);

    const [laps, setLaps] = useState([]);

    useEffect(() => {

        let interval;

        if (isRunning) {

            interval = setInterval(() => {

                setSeconds((prev) => prev + 1);

            }, 1000);

        }

        return () => clearInterval(interval);

    }, [isRunning]);



    const formatTime = () => {

        const hours = Math.floor(seconds / 3600);

        const minutes = Math.floor((seconds % 3600) / 60);

        const secs = seconds % 60;

        return (

            String(hours).padStart(2, "0") + ":" +

            String(minutes).padStart(2, "0") + ":" +

            String(secs).padStart(2, "0")

        );

    };



    const startTimer = () => {

        setIsRunning(true);

    };


    const pauseTimer = () => {

        setIsRunning(false);

    };



    const resumeTimer = () => {

        setIsRunning(true);

    };


    const resetTimer = () => {

        setIsRunning(false);

        setSeconds(0);

        setLaps([]);

    };


    const lapTimer = () => {

        setLaps([...laps, formatTime()]);

    };


    return (

        <div className="stopwatch">

            <h1>STOPWATCH</h1>

            <h2>{formatTime()}</h2>


            <div>

                {!isRunning && seconds === 0 && (

                    <button onClick={startTimer}>
                        Start
                    </button>

                )}

                {isRunning && (

                    <button onClick={pauseTimer}>
                        Pause
                    </button>

                )}

                {!isRunning && seconds > 0 && (

                    <button onClick={resumeTimer}>
                        Resume
                    </button>

                )}

                <button onClick={resetTimer}>
                    Reset
                </button>

                {isRunning && (

                    <button onClick={lapTimer}>
                        Lap
                    </button>

                )}

            </div>


            <h3>Lap Times</h3>

            {laps.map((lap, index) => (

                <p key={index}>

                    Lap {index + 1} : {lap}

                </p>

            ))}

        </div>

    );

};

export default Stopwatch;