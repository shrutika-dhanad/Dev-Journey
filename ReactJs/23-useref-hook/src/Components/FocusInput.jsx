import React from 'react'
import { useRef } from 'react'
const FocusInput = () => {

    let inputRef= useRef(0);

    function handleInput(){
        inputRef.current.focus() 
       }

  return (
    <div>
    <input style={{backgroundColor:'navy'} }ref={inputRef} />
    <button onClick={handleInput}>Focus the Input! </button>

    </div>
  )
}

export default FocusInput