import React from 'react'

import  { useRef } from 'react'
const ClickCounter = () => {

    const refCount= useRef(0);

    function handleClicks(){
        refCount.current= refCount.current+1;

        alert(`you have clicked btn ${refCount.current} times `)
    }

  return (
    <div>
     
     <button  onClick={handleClicks}>Click Me</button>
 
    </div>
  )
}

export default ClickCounter