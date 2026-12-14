// import React, { useEffect, useState } from 'react'

// const LoggerComponet = () => {
// const [count , setCount]= useState(0);

// useEffect(()=>{
//     console.log("Component render or Count Chnaged : " ,  count);

// })

//   return (
//     <div>
 
//      <h1>Count : {count}</h1>
//    <button onClick={()=>setCount(count+ 1)}
//    >Click</button>    
//     </div>
//   )
// }

// export default LoggerComponet

// import React from 'react'

import React from 'react'
import { useState , useEffect } from 'react'

const LoggerComponet = () => {
const [count , setCount] = useState(0);

useEffect(()=>{

  console.log("Component render and state changed ")
})


  return (
    <div>
      <h1>Count : {count }</h1>
      <button onClick={()=>setCount(count+ 1)}>Click me </button>
    </div>
  )
}

export default LoggerComponet
