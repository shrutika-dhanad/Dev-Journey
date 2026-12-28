// custom hook for Api

import { useEffect, useState } from "react";

function useFetch(url){

    // url is a parameter
    // We pass the API URL when using this Custom Hook.

    const [data, setData]= useState(null);  
    // stores Api response

    const [loading, setLoading]= useState(true)

   // Checks whether API is loading

    const[error, setError] = useState(null)

    // Stores error message if API fails

    useEffect(()=>{
        // Whenever the URL changes, the API request runs again.
        const fetchData= async()=>{
            // We create an asynchronous function because fetching API data takes time.
            try{
                setLoading(true)
                setError(null)

                const response = await fetch(url)
           // This sends a request to the given URL and waits for the response.
                if(!response.ok){
                
                    // If the HTTP response indicates a failure, we throw an error.

                    throw new Error("Something Went Wrong..")
                }
                const result = await response.json();
                   
                // Converts the response body into JavaScript data.

                setData(result)
                    // Stores the fetched information in the data state.

            }catch(err){
                setError(err)
            }
            finally{
                setLoading(false)
                // Whether the request succeeds or fails, loading becomes false after the request finishes.
            }
        }
        fetchData()
    },[url])

    return{
        data, loading , error

        // We return all three states so that other components can use them.
    }
}

export default useFetch;
