import React from 'react'

const TextCard = (props) => {
  return (
    <div>
     
      <input type="text" onChange={(e)=>{props.setBrand(e.target.value)}}/>
         <h1>Brnad Name : {props.brand}</h1>
      <br />

      <input type="number"  onChange={(e)=>{props.setYop(e.target.value)}}/>
      <h1>Year of published : {props.yop}</h1>
     
    </div>
  )
}

export default TextCard
