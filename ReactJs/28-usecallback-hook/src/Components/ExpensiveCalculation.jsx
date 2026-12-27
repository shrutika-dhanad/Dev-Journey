import React, { useCallback, useEffect, useState, useRef } from 'react'

const ExpensiveCalculation = () => {

    const [count, setCount]= useState(0)
    const [text, setText] = useState("")
   const previousFunction= useRef(null)
 const expensiveCalc= useCallback(()=>{
    console.log("running Expensive Calculation...")
     let result=0;
      for(let i=0; i< 100000000; i++){
        result = result +i;

      } 
      return result;

},[count])

useEffect(()=>{
if(previousFunction.current){
  if(previousFunction.current === expensiveCalc){
    console.log("Functiom not re-created..")
  }else{
    console.log("function got re-created..")
  }
}else{
   previousFunction.current=expensiveCalc;

}
},[expensiveCalc])
  return (
    <div>           

        <div>
            <input type="text"
            value={text}
             placeholder='type Something..' 
             onChange={(e)=>setText(e.target.value)}
             />
              <h3>Expensive Calcualtion result : {expensiveCalc()}</h3>

        </div>
   <h2>{count}</h2>
  <button onClick={(e)=>setCount(count+1)}>Increment Count</button>
  <br />



    </div>
  )
}

export default ExpensiveCalculation