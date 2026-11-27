import React from 'react'

const Input = ({name, setName}) => {
  return (
    <div>
      
      <input type="text"
       value={name}
       onChange={(e)=>setName(e.target.value)}
       placeholder='Enter Your Name'/>
    </div>
  )
}

export default Input
