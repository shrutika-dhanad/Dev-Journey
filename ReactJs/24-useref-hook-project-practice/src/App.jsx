import { useRef, useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [isPlaying, setIsplaying] = useState(false)
   let ref = useRef(null)

   function handleVdo(){
    let isPlayNext=!isPlaying;
     setIsplaying(isPlayNext);
     if(isPlayNext){
         ref.current.play();
     } 
     else{
      ref.current.pause();
     }
   }
  return (


   <div>
 

     <h1>!.. Play And Pause Video ..!</h1>
      <br />
      <button  className='btn' onClick={handleVdo}>{isPlaying ? "pause" : "play"}</button>
      <br />
      <br />
      <hr />
      <video className='vdo' ref={ref}
        width="550"
        onPlay={()=>setIsplaying(true)}
        onPause={()=>setIsplaying(false)}
      >
          <source
          src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
          type="video/mp4"
        />

      </video>

    <hr />


   </div>
  )
}

export default App
