import React, { useEffect, useState } from 'react'
import './App.css'

const App = () => {

  const [user , setUser]= useState(null);

useEffect(()=>{

  async function  fetchData() {
     try{
     const response = await fetch('https://jsonplaceholder.typicode.com/users/1')
     const data = await response.json();
      setUser(data)
    
     }
  catch(err){
    console.log("dtata not fetched " + err)
  }
}
  fetchData()
})
  return (
    <div>
      <h1> !Users Information !</h1>

        {
          user ? (
          <div>
            <h1>{user.name}</h1>
           <h1>{user.id}</h1>
           <h1>{user.email}</h1>
          <h2>{user.address.street}</h2>
   

            </div>

          ) : 
          (
            <h3>Loading Data </h3>
          )
        }

    </div>
  )
}


export default App
