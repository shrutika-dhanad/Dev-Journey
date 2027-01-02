import React from 'react'
import { useParams } from 'react-router-dom'
const User = () => {
const {Userid}=useParams()
    return (
    <div className='bg-gray-600 text-white flex  justify-center align-middle ' >User :{Userid} </div>
  )
}

export default User