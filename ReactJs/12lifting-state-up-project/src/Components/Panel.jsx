import React from 'react'

const Panel = (props) => {
  return (
    <div>
     <section>
        <h3>{props.title}</h3>
        {props.isActive ? (
            <p>{props.children}</p>
        ):(
            <button onClick ={props.onShow}>Show</button>
        )}
     </section>
      
        
    </div>
  )
}

export default Panel
