import { useRef, useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import StopWatch from './Components/StopWatch'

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
   </div>
  )
}

export default App
