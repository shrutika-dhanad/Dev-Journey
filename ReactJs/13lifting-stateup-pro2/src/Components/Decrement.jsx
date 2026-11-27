import React from 'react'

const Decrement = ({count, setCount}) => {
  return (
    <div>
      <button onClick={()=>{setCount(Math.max(0,count-1))}}>Decrement</button>
    </div>
  )
}

export default Decrement
