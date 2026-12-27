import React from 'react'

const ChildComponent = (props) => {
console.log("child component got rerenderd again    ")

  return (
    <div>
    <button onClick={props.handelClick}>{props.btnName}</button>
    </div>
  )
}

export default ChildComponent