import { useState } from 'react'
import './App.css'
import ColorSwitcher from './Components/ColorSwitcher'

function App() {
  const [Clicks, setClicks] = useState(0)

  function handleClickOutSide(){
     
     setClicks(Clicks=> Clicks+1);
  }

  function getRandomLightColor(){
    let r= 150+ Math.round(100*Math.random());
    let g= 150+ Math.round(100*Math.random());
    let b= 150+ Math.round(100*Math.random());

    return `rgb(${r} , ${g} , ${b})`;


  }
function handleChnageColor(){
  let bodyStyle= document.body.style;
  bodyStyle.backgroundColor=getRandomLightColor();

}
  return (
   <div onClick={handleClickOutSide}> 
   <ColorSwitcher  onChnageColor={handleChnageColor}/>
   <br />
   <br />
   <h2>Clicks On The Page : {Clicks}</h2>
   </div>
  )
}

export default App
