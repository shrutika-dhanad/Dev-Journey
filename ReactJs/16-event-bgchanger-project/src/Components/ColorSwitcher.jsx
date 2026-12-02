import React from 'react'

const ColorSwitcher = ({onChnageColor}) => {
  return (
  
     <button onClick={e=>
     {e.stopPropagation();
      onChnageColor();
     }}> 
      Change Color
      </button>
    
  )
}

export default ColorSwitcher
