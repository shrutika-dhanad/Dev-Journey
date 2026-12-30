import React, { useContext, useState } from 'react'
import UserContext from '../Context/UserContext'
const Login = () => {
const[username , setUserName]= useState('')
const [password, setPassword] = useState('')

const{setUser} = useContext(UserContext)

const handleSubmit=(e)=>{
  e.preventDefault();  //bydefault when we we submit something -> value url chya through kutb na kuth nighun jate /
                //kivha Post method Throgh jate
     setUser({username, password})
}

  return (
    <div>
       
         <h2>Login</h2>
         <br />
         <input type="text"
          placeholder='Enter Username'
          value={username}
          onChange={(e)=>setUserName(e.target.value)}
         />
         {"    "}
       
         <input type="text" 
         placeholder='Enter Password'
         value={password}
         onChange={(e)=>setPassword(e.target.value)}

         />
        <br />
         
         <br />
         <button onClick={handleSubmit}>Submit</button>


    </div>
  )
}

export default Login