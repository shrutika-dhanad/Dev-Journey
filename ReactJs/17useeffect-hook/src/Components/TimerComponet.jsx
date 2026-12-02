import React, {useState, useEffect } from 'react'

const TimerComponet = () => {

    const [timer , setTimer]= useState(0)


    useEffect(()=>{
        
        const intervalId= setInterval(() => {
            console.log("Timer Started")
            setTimer(prevTimer => prevTimer + 1)
        }, 1000);
        
        return ()=>{
            console.log("time to Stop")
            clearInterval(intervalId)       

        };
    }, [])
  return (
    <div>
     <h2>Seconds : {timer}</h2>  
     </div>
  )
}

export default TimerComponet
