import React, { useState, useMemo } from 'react'

const WithUseMemo = () => {
    const [count, setCount ]= useState(0);
    const [number , setNumber] = useState(5);
   const result = useMemo(() =>
    {
       console.log("using useMemo hook ")
        return number*number;
     } ,
    [number])
  return (
    <div>
        
    <hr />
    <br />
 

    <h3>Counter : {count}</h3>
    <button onClick={()=>setCount(count+1)}>Click Counter Button</button>
      <br />

      <button onClick={()=>setNumber(number+1)}>Increase number Btn</button>
       <h3>Square of Number  : {result}</h3>

    </div>
  )

}
export default WithUseMemo