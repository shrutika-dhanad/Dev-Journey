import { createContext, useReducer, useState } from 'react'

import './App.css'
import ChildA from './Components/ChildA'

const userContext = createContext()
const themeContext = createContext()

function App() {
  const [user, setUser] = useState({name:"Shrutika" , age : 21})
  const [ theme, setTheme] =useState('light');

  return (
    <div>
<userContext.Provider value={user}>
  
<themeContext.Provider value={{theme,setTheme}}>
  
    <div className='container' style={{backgroundColor:theme==='light'? 'white' : 'black'}}>
        <ChildA/>
    </div>
  
</themeContext.Provider>
   
</userContext.Provider>


   
    </div>
  )
}

export default App
export {userContext}
export {themeContext}