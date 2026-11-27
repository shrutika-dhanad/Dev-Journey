import React from 'react'

const Increment = ({count, setCount}) => {
  return (
    <div>
      
      
      <button onClick={()=>setCount(count+1)}>Increment</button>

      <h2>Count :{count}</h2>
        





    </div>
  )
}

export default Increment
