import React, { useEffect, useState } from 'react'

const DataFetcher = () => {
const [data, setData]= useState([])
const [loading , setLoding]= useState(true);

useEffect(() => {

    fetch('https://jsonplaceholder.typicode.com/posts')
    .then(Response => Response.json())
    .then(data =>{
    setData(data)
    setLoding(false)
    });
}, [])


  return (
    <div>
      {loading ? (
    <h1>Loadding</h1>  
      ) :   
      (
        <ul>
            {data.map(post => (
                <li key={post.id} > {post.title}</li>
            ))}
        </ul>   
      )}
    

    </div>
  );
}

export default DataFetcher

