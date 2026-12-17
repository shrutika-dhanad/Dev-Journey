import React, { useState, useRef } from "react";

const StopWatch = () => {
  const [timer, setTimer] = useState(0);

  let timerRef = useRef(null);

  function startTimer() {
    timerRef.current = setInterval(() => {
      setTimer((timer) => timer + 1);
    }, 500);
  }

  function stopTimer() {
    clearInterval(timerRef.current);
    timerRef.current = null;
  }

  function ResetTimer() {
    stopTimer();
    setTimer(0);
  }
  return (
    <div>
      <hr />

      <h1>StopWatch : {timer} Seconds..!</h1>

      <button onClick={startTimer}>Start</button>
      <br />
      <button onClick={stopTimer}> Stop</button>
      <br />
      <button onClick={ResetTimer}>Reset</button>
      <hr />
    </div>
  );
};

export default StopWatch;
