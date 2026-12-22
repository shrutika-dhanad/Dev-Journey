import React, { useState } from 'react'

const WithousMemo = () => {
const [count, setCount]= useState(0);
const [number, setNumber] = useState(5);

function calculateSquare(){
console.log("inside calculate Function")

return number * number;

}
const result = calculateSquare();


  return (
    <div>
        <br />
        <br />
        <hr />

<h2>Counter : {count}</h2>
 <button onClick={()=>setCount(count+1)}>click Counter</button> 
<br />
 
 <button onClick={()=>setNumber(number+1)}>Increase Number </button>
 <h2>Number : {result}</h2>

    </div>
  )
}

export default WithousMemo