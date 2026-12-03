import React, { useContext } from 'react'
import { UserContext, ThemeContext } from '../App'


const ChildC = () => {
    const user = useContext(UserContext);
    const {theme,setTheme}= useContext(ThemeContext);

    
        function handleTheme(){
            if(theme==='light'){
                setTheme('black')
            }else{
                setTheme('light')
            }
        }
    
    

  return (
    <div>
  <h1>Hello {user.name} </h1>
  <br />
  <br />
  <button onClick={handleTheme}>Chnage Theme</button>




    </div>
  )
}

export default ChildC
