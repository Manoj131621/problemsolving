import { useEffect, useState } from "react";

function App() {
    const [count, setCount] = useState(0);
    const [isRunning, setIsRunning] = useState(false); // Track if timer is active

    useEffect(() => {
        let intervalId;

        if (isRunning) {
            intervalId = setInterval(() => {
                setCount((prev) => (prev >= 60 ? 0 : prev + 1));
            }, 1000);
        }

        // Cleanup: clear interval when isRunning changes or component unmounts
        return () => clearInterval(intervalId);
    }, [isRunning]); // Dependency array reacts to start/stop

    const handleReset = () => {
        setIsRunning(false);
        setCount(0);
    };

    return (
        <div style={{ textAlign: "center", marginTop: "50px" }}>
            <h1>{count}</h1>
            <button onClick={() => setIsRunning(true)}>Start</button>
            <button onClick={() => setIsRunning(false)}>Stop</button>
            <button onClick={handleReset}>Reset</button>
        </div>
    );
}

export default App;

import { useEffect, useState } from "react";

function Timer() {
    const [count, setCount] = useState(0);
    const [isRunning, setIsRunning] = useState(false);

    useEffect(() => {
        let intervalId;
        
        // Only start the interval if isRunning is true
        if (isRunning) {
            intervalId = setInterval(() => {
                setCount((prev) => {
                    if (prev === 60) return 0;
                    return prev + 1;
                });
            }, 1000);
        }

        // Cleanup: stops the interval when isRunning changes or component unmounts
        return () => clearInterval(intervalId);
    }, [isRunning]); // Effect re-runs whenever isRunning state changes

    const handleStart = () => setIsRunning(true);
    const handleStop = () => setIsRunning(false);
    const handleReset = () => {
        setIsRunning(false);
        setCount(0);
    };

    return (
        <div style={{ textAlign: "center", marginTop: "20px" }}>
            <h1>{count}</h1>
            <div>
                <button onClick={handleStart}>Start</button>
                <button onClick={handleStop}>Stop</button>
                <button onClick={handleReset}>Reset</button>
            </div>
        </div>
    );
}

export default Timer;

