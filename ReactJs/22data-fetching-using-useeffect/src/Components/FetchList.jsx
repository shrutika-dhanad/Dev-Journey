import React, { useEffect, useState } from 'react'


const FetchList = () => {
const [user , setUsers]= useState([])
const [loading , setLoading]= useState(true);
const [error , setError]= useState(null);

useEffect(()=>{
    async function dataFetching() {
        try{
        const response = await fetch('https://jsonplaceholder.typicode.com/users')
        const data = await response.json();
        setUsers(data)
    }catch(err){
         setError(err);
    }finally{
       setLoading(false);
    }

}
dataFetching();

},[])

if(loading ) return <p>Loading....</p>
if(error)  return  <h2>error : {error}</h2>
  return (
    <div>
    <h2>I am From Fetchlist Component..</h2>
   
   
       <ul>
        {/* {user.map(u=><li  key={u.id}>{u.name}</li>)}
         */}
  

             <h2>Users All Data</h2> 
             {
                user.map((u)=>(
                    <div key={u.id}> 
                        <h3>ID : {u.id}</h3>
                        <h4>User Name : {u.name}</h4>
                        <p>Email : {u.email}</p>
                        <p>Address : {u.address.street}</p>
                    </div>
                ))
             }
   
       </ul>

    </div>
  )
}

export default FetchList