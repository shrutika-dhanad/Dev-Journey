import { useRef, useState } from 'react'

import './App.css'
import StopWatch from './Components/StopWatch'
import ClickCounter from './Components/ClickCounter';
import FocusInput from './Components/FocusInput'
import ScrollImage from './Components/ScrollImage'
import PlayAndPauseVDO from './Components/PlayAndPauseVDO';

function App() {
  const [count, setCount] = useState(0)
let val = useRef(0);
let btnRef = useRef()

function handleClick(){
  val.current= val.current + 1;
  console.log("i am chnaging : " + val.current)
  setCount(count+1)
}

function changeColor(){
    btnRef.current.style.backgroundColor="red"
}
  

  return (
   <div>

        <h1>Count : {count}</h1>

        <button ref={btnRef} className='btn1'   onClick={handleClick}>Increment</button>

        <hr />
        <br />

        <button  onClick={changeColor}>chnage the button color</button>
        

        <div>
          <StopWatch />
        </div>


        <br />
        <hr />

        <div>
          <ClickCounter/>
        </div>

        <br />
        <hr />
   
   <div>
    <FocusInput />
   </div>
   <div>
    <ScrollImage/>
   </div>
   <br />
   <hr />
    
    <PlayAndPauseVDO/>

   </div>
  )
}

export default App
