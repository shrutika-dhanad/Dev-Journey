import React, { useEffect, useState } from 'react'

const DarkModeToggle = () => {

    const [ dark, setDark]= useState(false);

    useEffect(()=>{
        document.body.classList.toggle("dark" , dark);
    },[dark]);
  return (
    <div>
 
 <button onClick={()=>setDark(d => !d)}>
     
     {dark ? "Light" : "Dark" } Mode 
  </button>
         

    </div>
  )
}

export default DarkModeToggle