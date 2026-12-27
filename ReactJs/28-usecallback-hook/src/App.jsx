import { useCallback, useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import ChildComponent from './Components/ChildComponent'
import ExpensiveCalculation from './Components/ExpensiveCalculation'
import CallBackHookPractice from './Components/CallBackHookPractice'

function App() {
  const [count, setCount] = useState(0)


  // function handleClick(){
  //   setCount(count+1)
  // }  it makes function freeze 

  // const handleClick= useCallback(()=>{
  //   setCount(count +1 )
  // },[])  we cound't pass any  value on dependency array so the count will change only one time ans count become : 1 


  const handleClick= useCallback(()=>{
   
    setCount(count +1 )

  },
  [count])

  //and if we pass the count in dependecy list when the count chnage the handelclick function rerendered and state chnage and component rerendered and 
  //we also psss the function refrence to the child component then function will recreate when count chnage and child component also rerendered.



  return (
  
<div>

    <div>
    
        <h1>Count : {count}</h1>

        <button onClick={handleClick}>Increment</button>
    </div>
    <ChildComponent btnName="click me" handelClick={handleClick} />

<hr />
<hr />
<br />

    <div>
     <h2>Expensive Calculation Project..</h2>
     <ExpensiveCalculation/>      
    </div>

  <hr />
  <br />

  <CallBackHookPractice/>
</div>

  )
}

export default App
