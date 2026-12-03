import { createContext, useState } from 'react'
import ChildA from './Components/ChildA';
import './App.css'
import ColorSwitcher from './../../16-event-bgchanger-project/src/Components/ColorSwitcher';
const UserContext= createContext();
const ThemeContext= createContext();



function App() {
  const [user, setUser] = useState({name:"shrutiiii"})

  const [theme , setTheme]= useState('light');


  return (
 <div style={{color:"green"}}>

     <UserContext.Provider value={user}>
      
      <ThemeContext.Provider value={{theme, setTheme}}>
        <div id='container' style={{backgroundColor : theme ==='light' ? "pink" : "black"} }>
          <ChildA/>
        </div>
       
 

      </ThemeContext.Provider>
    
     </UserContext.Provider>
  

 </div>
  )
}

export default App
export {UserContext}
export {ThemeContext}
