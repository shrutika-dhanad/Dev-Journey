import { useState } from 'react'
import { createContext } from 'react';
import './App.css'
import UserInfo from './Components/UserInfo'
const CurrentUserContext = createContext(null);

function App() {
  const [currentUser, setCurrentUSer] = useState("shrutika")

  return (
     <div>
        <CurrentUserContext.Provider value={currentUser}>
          <UserInfo/>
        </CurrentUserContext.Provider>
     </div>
  )
}

export default App
export {CurrentUserContext}