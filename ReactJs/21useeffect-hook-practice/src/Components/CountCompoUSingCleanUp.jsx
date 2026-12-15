import React, { useEffect, useState } from 'react'

const CountCompoUSingCleanUp = () => {

const [count, setCount]= useState(0);

useEffect(()=>{

    const timer = setInterval(()=>{
 
        setCount(prevCount => prevCount + 1)
    },1000)

    return()=>{
        clearInterval(timer)
    };
    
},[])

  
  return (
    <div>
      <h1>Timer : {count}</h1>
    </div>
  )
}

export default CountCompoUSingCleanUp
