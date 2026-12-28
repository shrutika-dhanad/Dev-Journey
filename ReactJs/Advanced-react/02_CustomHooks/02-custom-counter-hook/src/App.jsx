import { useState } from 'react'
import useCounter from './Hooks/useCounter'
import useFetch from './Hooks/useFetchHook'
import useWindowSize from './Hooks/useWindowSize'
import useToggel from './Hooks/useToggle'


function App() {
 const {count, increment, decrement}= useCounter()

 const{data, loading, error}= useFetch( "https://jsonplaceholder.typicode.com/users")

 const {width, height}= useWindowSize();


 const [isOn , toggle]= useToggel(false);


  
 if(loading){
  return <h2>Loading... </h2>
 }
 if(error){
   return <h2>Error : {error}</h2>
 }

<p>---------------------------------------**----------------------------------------</p>


  return (
    <div>
        <h1>Counter : {count}</h1>
         <button onClick={increment}>Increment</button>

         <button onClick={decrement}>decrement</button>

         <br />
         <br /><hr />
         <hr />
         <h2>useFetch Component for fetching The Data</h2>
        
           <br />
           <div>

          <h1>USers List</h1>

             {
               data.map((usersData)=>(
                  <h4 key={usersData.id }>
                     <br />
                    {usersData.id } --
                    {usersData.name }
                  Email  : 
                    {usersData.email}
                  </h4>
               ))

             }

  <hr /><hr />
  <br />


<div>
     <h1>Window Width : {width}</h1>
<br />
     <h1>Window Height : {height}</h1>



</div>
<br />
<hr />

<div>
            <h1>{isOn ? "ON " : "OFF"}</h1>
                <h2> result : {isOn ? "on" : "off"}</h2>
            <button onClick={toggle}>Toggle</button>
</div>

           </div>
          

          



      

    </div>
  )
}

export default App
