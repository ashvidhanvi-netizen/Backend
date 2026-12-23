import React, { useState, useEffect, useRef } from 'react'

const Stopwatch = () => {

    const [time, setTime] = useState(0)

    const [laps, setLaps] = useState([])

    const [running, setRunning] = useState(false)

    const intervalRef = useRef(null)


   
    const startTimer = () => {

        if (!running) {

            setRunning(true)

        }

    }


    
    const stopTimer = () => {

        setRunning(false)

    }


    
    const resetTimer = () => {

        setRunning(false)

        setTime(0)

        setLaps([])

    }


    
    const lapTimer = () => {

        setLaps([...laps, time])

    }


    useEffect(() => {

        if (running) {

            intervalRef.current = setInterval(() => {

                setTime((prevTime) => prevTime + 1)

            }, 1000)

        }


        return () => {

            clearInterval(intervalRef.current)

        }

    }, [running])


    // Convert Seconds into Minutes and Seconds
    const formatTime = (seconds) => {

        const minutes = Math.floor(seconds / 60)

        const remainingSeconds = seconds % 60

        return `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`

    }


    return (

        <div className="container">

            <h1>Stopwatch Application</h1>

            <h2 className="timer">

                {formatTime(time)}

            </h2>


            <div className="stopwatch-buttons">

                <button onClick={startTimer}>
                    Start
                </button>

                <button onClick={stopTimer}>
                    Stop
                </button>

                <button onClick={resetTimer}>
                    Reset
                </button>

                <button onClick={lapTimer}>
                    Lap
                </button>

            </div>


            <h3>Lap Times</h3>

            <ul>

                {laps.map((lap, index) => (

                    <li key={index}>

                        Lap {index + 1} : {formatTime(lap)}

                    </li>

                ))}

            </ul>

        </div>

    )

}

export default Stopwatch