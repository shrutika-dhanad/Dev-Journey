import React, { useEffect } from 'react'

const NavBar = ({color,count}) => {

useEffect(()=>{
  alert("hey i am from navBar i am run on every render..")
})

useEffect(()=>{
alert("runs only on first Render");
},[])

useEffect(()=>{
  alert("runs when count was chnaged")
},[count])


  //runs when color was chnaged 
useEffect(()=>{
  alert ("runs when color was chnaged..")
},[color])


useEffect(()=>{

  alert("runs only on 1st render..")

  return()=>{
    alert("component was unmounted..")
  }
},[])
  return (
    <div>
      
      <h1>I am navBar of {color}</h1>
    </div>
  )
}

export default NavBar
