import { useState } from 'react'


import './App.css'
import LoggerComponet from './Components/LoggerComponet'
import TimerComponet from './Components/TimerComponet'
import DataFetcher from './Components/DataFetcher';
import ResizeWinWidth from './Components/ResizeWinWidth';
import MultiEffectComponent from './Components/multiEffectComponent';
function App() {

  return (
 <div>

   <LoggerComponet/>  
   
   {/* //runs on every render  */}
   {/* <TimerComponet/> */}
    {/* <DataFetcher/> */}

    {/* <ResizeWinWidth/> */}
     
     {/* <MultiEffectComponent/> */}

 </div>
  )
}

export default App
