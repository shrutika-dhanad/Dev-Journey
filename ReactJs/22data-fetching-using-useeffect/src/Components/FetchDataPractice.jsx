import React, { useEffect, useState } from 'react'

const FetchDataPractice = () => {

    const [user , setUser]= useState([]);
    const [loading , setLoading] = useState(true);
    const [error, setError]=  useState(null);


    useEffect(()=>{
  async function fetchDetail() {
     try{

     const response = await fetch('https://jsonplaceholder.typicode.com/users')
       const data = await response.json();
       setUser(data);
     }catch(err){
       setError(err);
     }finally{
      setLoading(false)
     }
  }
  fetchDetail()
    },[]);

    if(loading) return <p>Loading...</p>
    if(error) return <P>Error : {error}</P>



  return (
    <div>
            {
                user.map((u)=>(
                    <div key={u.id}>
                        <h1>{u.name}</h1>
                        <h2>{u.id}</h2>
                        <h3>{u.email}</h3>
                    </div>
                ))
            }
    </div>
  )
}

export default FetchDataPractice