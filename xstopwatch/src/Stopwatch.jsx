import React, { useEffect, useState } from 'react'

const Stopwatch = () => {
  const [time, setTime] = useState(0);
  // State to determine if the stopwatch is running
  const [isRunning, setIsRunning] = useState(false);

  const handleStartStop = () => {
    setIsRunning(!isRunning);
  };

  // Function to reset the stopwatch
  const handleReset = () => {
    setIsRunning(false);
    setTime(0);
  };

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;
    return `${minutes}:${seconds < 10 ? `0${seconds}` : seconds}`;
  };

  useEffect(()=>{
      let interval;
      if(isRunning){
        interval = setInterval(()=>{
          setTime((prevtime)=> prevtime+1);
        }, 1000);
      }
      return ()=>clearInterval(interval);
  }, [isRunning]);

  return (<div>
    <h1>Stopwatch</h1>
      <p>Time: {formatTime(time)}</p>
      {/* Button toggles between Start and Stop */}
      <button onClick={handleStartStop}>{isRunning ? 'Stop' : 'Start'}</button>
      {/* Reset button resets time and stops the stopwatch */}
      <button onClick={handleReset}>Reset</button>
      </div>
  )
}

export default Stopwatch;

