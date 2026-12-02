
import React, { useEffect, useState } from 'react';

const MultiEffectComponent = () => {

  const [count, setCount] = useState(0);
  const [second, setSecond] = useState(0);

  // First useEffect
  useEffect(() => {
    console.log("Count changed:", count);
  }, [count]);

  // Second useEffect
  useEffect(() => {

    const intervalId = setInterval(() => {
      setSecond(prevSecond => prevSecond + 1);
    }, 1000);

    return () => {
      clearInterval(intervalId);
    };

  }, []);

  return (
    <div>

      <button onClick={() => setCount(count + 1)}>
        Click
      </button>

      <h2>Count: {count}</h2>

      <h2>Seconds: {second}</h2>

    </div>
  );
};

export default MultiEffectComponent;
