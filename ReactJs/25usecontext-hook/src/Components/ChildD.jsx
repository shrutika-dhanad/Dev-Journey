import React, { useContext } from 'react'
import {themeContext} from '../App'

const ChildD = () => {
const {theme, setTheme}=useContext(themeContext)

    function handleTheme(){
        
        if(theme==='light'){
            setTheme('dark')
        }else{
            setTheme('light')
        }

    }
  return (
    <div>
    
      <button onClick={handleTheme}>Change Theme</button>

    </div>
  )
}

export default ChildD