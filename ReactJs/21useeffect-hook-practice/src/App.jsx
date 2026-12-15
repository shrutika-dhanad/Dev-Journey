import { useState, useEffect } from 'react'

import './App.css'

import NavBar from './Components/NavBar'
import CountCompoUSingCleanUp from './Components/CountCompoUSingCleanUp';
function App() {
  const [count, setCount] = useState(0)
  const [color, setColor]= useState(0);


 

 
  // useEffect(()=>{
  // alert("Count was Chnaged")
  // setColor(color + 1)
  // },[count])
  return (
    <div>
     

    

      <h3>

      !| Shrutika Dhanad  | Leaning React | by Love Babbar |!
      
      </h3>
      <button className='btn' onClick={()=>setCount(count + 1 )}>Click Me </button>
      <br />
      <br />
      <h2>Count : {count }</h2>
      
      {/* <NavBar color={"navy " + "Blue "  + color}/> */}
     {/* <CountCompoUSingCleanUp /> 200 */}
        

    </div>
  )
}

export default App
