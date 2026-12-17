import React from 'react'
import {useState,  useRef } from 'react';
import './play.css'

const PlayAndPauseVDO = () => {

    const [isPlaying, setIsPlaying]=useState(false);
    const ref = useRef(null);


    function handleClick(){
        const nextIsPlaying = !isPlaying;
        setIsPlaying(nextIsPlaying);

        if(nextIsPlaying){
            ref.current.play();

        }
        else{
            ref.current.pause();
        }
    }

  return (
    <div className='main'>

        <button className='btnvdo' onClick={handleClick}>{isPlaying? "pause" : "play"}</button>


            <video
            width="550"
        ref={ref}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)} >
       
<source
          src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
          type="video/mp4"
        />


        </video>  
    </div>
  )
}

export default PlayAndPauseVDO