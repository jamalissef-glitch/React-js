import React, { useState, useEffect } from 'react';


const Countdown = () => {
  const [intitialTime, setInitialTime] = useState(50);
  const [timeLeft, setTimeLeft] = useState(50);
  const [isRunining, setIsRuning] = useState(false)
  
  useEffect(() => {
    let timerId;
    if (isRunining && timeLeft > 0) {
      timerId = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } 

    return() => clearInterval(timerId)

  }, [isRunining, timeLeft])

  const handleStart = () => {
    if (timeLeft > 0) {
      setIsRuning(true);
    }
  }

  const handleStop = () => {
    isRunining (false)
  }

  const handleReset = () => {
    setIsRuning(false)
    setTimeLeft (intitialTime)
  }

  const handleInputChange = (e) => {
    const value = Number(e.target.value)
    setInitialTime(value)
    setTimeLeft(value)
    setIsRuning(false)
  }

  return (

    <div>
      <h2>Countdown Timer</h2>
      <label>Set Time</label>
      <input
        type="number"
        value={intitialTime}  
        onChange={handleInputChange}
      />

      <p>Time Left: {timeLeft} seconds</p>
      <button onClick={handleStart} disabled={isRunining || timeLeft ==== 0}>Start
      
      </button>
      <button onClick={handleStop} disabled={!isRunining}>Stop</button>
      <button onClick={handleReset} disabled={!isRunining}>Reset</button>

    </div>

)

}

export default Countdown;
