import React from 'react'
import { useContext } from 'react'
import ChildD from './ChildD'
import { userContext } from '../App'
const ChildC = () => {

    const data = useContext(userContext)
      
  return (
    <div>
        <br />
     <h2>From Child C</h2>
     <h1>User Data : {data.name}  , {data.age}</h1>
         <hr />

         <ChildD/>
    </div>
  )
}

export default ChildC