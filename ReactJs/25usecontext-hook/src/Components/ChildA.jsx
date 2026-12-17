import React, { useContext } from 'react'
import ChildB from './ChildB'
import {userContext} from '../App'
import NavBar from './../../../21useeffect-hook-practice/src/Components/NavBar';
const ChildA = () => {

    const userData= useContext(userContext)

  return (
    <div>
     
     Name : {userData.name} 
     <br />
     Age : {userData.age}
    <ChildB/>

    </div>
  )
}

export default ChildA