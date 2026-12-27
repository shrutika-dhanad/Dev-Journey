import React, { useCallback, useState } from 'react'

const CallBackHookPractice = () => {

    const [count , setCount]= useState(0);
    const[text, setText]= useState('')

       const showMsg = useCallback(()=> {
        console.log("msg showed")
        console.log("function created")
       },[])
    
        const showCount= useCallback(()=>{
            console.log("Current Count :" , count);
        },[count]);



       console.log("component Rendered..")
  return (
    <div>
         <div>
            <button onClick={()=>setCount(count+1)}>Increase</button>
            <br />


            <h2>Count : {count}</h2>
         </div>
         <div>
            <input type="text"
            placeholder='Enter Something'
            value={text}
            onChange={(e)=>setText(e.target.value)}
            />
            <br />
         
            <br />
            <button onClick={showMsg}>Show message</button>
          
         </div>

         <br /><br /><br /><hr /><hr />
        <h2>Count Show : {count}</h2>
        <button onClick={showCount}>Show count </button>

    </div>
  )
}

export default CallBackHookPractice