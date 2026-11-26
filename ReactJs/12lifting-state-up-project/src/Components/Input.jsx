import React from 'react'

const Input = (props) => {
  return (
    <div>
      <label>
        {props.Label}
        <input value={props.value} onChange={props.setText}/>
      </label>

      <label>


      </label>
    </div>
  )
}

export default Input
