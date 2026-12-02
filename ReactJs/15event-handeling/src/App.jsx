import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  function handleClick(){
    
     alert("I am Clicked") 

  }

  function handleMouseOver(){
    console.log("hover on Para")
  }

  function handleChange(e){
    console.log("value till Now :", e.target.value)
  }
  return (
   <div>


        <form>
  
           <input type="text" onChange={handleChange}/>

        </form>


            <form onSubmit={()=>{alert("submit kr du kya ")}}>
            <button type='submit'>Submit</button>
            </form>

           {/* immideate innvocation */}
               {/* means it invoke before we clicks on the button ->>>> It is a bad Practice
                */}
                {/* 
                so Always pass the functions reference rather than immidiate innvocation.  */}
              <form onSubmit={alert("submit kru ka aa")}>
                <button type='submit'> Click Here</button>
              </form>
   
        <p onMouseOver={handleMouseOver}  style={{color:"Red", border:"2px solid black"}}>
          I am Para
        </p>
   
      <button onClick={handleClick}> Click Me</button>
   </div>
  )
}

export default App
