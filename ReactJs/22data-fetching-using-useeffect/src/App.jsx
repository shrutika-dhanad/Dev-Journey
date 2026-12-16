import React, { useEffect, useState } from 'react'
import './App.css'
import FetchList from './Components/fetchList';
import DebouncedSearch from './Components/DebouncedSearch';
import FetchDataPractice from './Components/FetchDataPractice';
import DarkModeToggle from './Components/DarkModeToggle';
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
  
  <hr />
  <hr />
  <br />
  <br />

  
   {/* <FetchList/> */}
<hr />
<hr />
<br />
<div className='searchbound'>

<DebouncedSearch/>







</div>
<br />
<br /> 
<hr />
<hr />
<h2>I am Practicng the Data fetching.....!</h2>
<FetchDataPractice />
 

 <br />
<br /> 
<hr />
<hr />

<h2>Dark And Light Toggle Project </h2>
 <DarkModeToggle/>
    </div>
  )
}


export default App
