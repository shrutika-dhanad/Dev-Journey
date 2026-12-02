import React, { useState, useEffect } from 'react'

const ResizeWinWidth = () => {

    const [windowWidth , setWindowWidth]= useState(window.innerWidth);

    useEffect(() => {
    const handleresize =()=>setWindowWidth(window.innerWidth)
    console.log("event listern added ")
    window.addEventListener('resize' , handleresize)

      return () => {
        console.log("event listener removed..")
        window.removeEventListener('resize', handleresize)
      };
    }, [])
    

  return (
    <div>
      <h2>Window width : {windowWidth}</h2>
    </div>
  )
}

export default ResizeWinWidth
