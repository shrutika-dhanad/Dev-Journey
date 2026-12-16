import React, {useState,  useEffect } from 'react'

const DebouncedSearch = () => {

    const [query, setQuery]= useState("");
    const [debounced, setDebounced]= useState("");
    useEffect(()=>{
   
         const id = setTimeout(function(){
            setDebounced(query)
         },500)
 
         
         return()=>{
            clearTimeout(query);
        }
        


    },[query])

  return (
    <div>
        <input value={query} onChange={e=>setQuery(e.target.value)} />
        <h1>seaching for debounced : {debounced}</h1>
    </div>
  )
}

export default DebouncedSearch