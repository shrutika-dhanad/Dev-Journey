import React, { useState } from 'react'
import { CurrentUserContext } from '../App'
import { useContext } from 'react'
const UserInfo = () => {
    const user= useContext(CurrentUserContext)
    const [showMessage, setShowmsg]= useState(false);

    function handleClick(){
        setShowmsg(true)

    }

  return (
    <div>
   
     <h1>hello Coder</h1>
     {
        !showMessage && (
     <button onClick={handleClick}>Login as Shrutika!</button>

           )}


     {
        showMessage && (
            user!=null ? <h1>You login as {user}.welcome</h1>
            :
             <h3>Please Login Shrutika</h3>
           

        )
     }
    </div>
  )
}

export default UserInfo