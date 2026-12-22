import { useMemo, useState } from 'react'
import './App.css'
import { useActionData } from 'react-router-dom'
import WithousMemo from './Components/WithousMemo';
import WithUseMemo from './Components/WithUseMemo';
import ProductList from './Components/ProductList';

function App() {
  const [count, setCount]= useState(0)
  const [input , setInput]= useState(0);

  function expensiveTask(num){
    console.log("inside Expensive loop")
    for(let i=0; i<=10000000; i++){}
     return num*2
  }
  

   const expenseData=useMemo(() => 
    expensiveTask(input ,  
    [input]))
  return (
    <div>

   <div>
     <button onClick={()=>setCount(count+1)}> Increase</button>         
      <h2>Count : {count}</h2>
</div>

      
      <div>
        <input type="number" placeholder='enter the number ' value={input}
        onChange={(e)=>setInput(e.target.value)} />
      </div>

   
      <div>
       <h2>expense Data : {expenseData}</h2>
      </div>


<WithousMemo/>
<WithUseMemo/>
<ProductList/>

    </div>
  )
}

export default App
