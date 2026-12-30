import { useState } from 'react'
import './App.css'
import UserContextProvider from './Context/UserContextProvider'
import Login from './Components/Login'
import Profile from './Components/Profile'

function App() {
 

  return (
  
  
  <UserContextProvider>
    <h3>React | Context APi | Shrutika </h3>
    <br />
   <Login />
   <Profile/>
  </UserContextProvider>
  )
} 

export default App
