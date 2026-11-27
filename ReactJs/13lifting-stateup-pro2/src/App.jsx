import { useState } from 'react'

import './App.css'
import Input from './Components/Input';
import Display from './Components/Display';
import Increment from './Components/Increment';
import Decrement from './Components/Decrement';
function App() {
 const [name , setName]= useState('');
const[count , setCount]=useState(0);


  return (
   <div>

    <h1>State Lifting </h1>
<Input disc="Hello.. " name ={name}  setName={setName} />
<Display name={name} />


<Increment count ={count} setCount={setCount}/>
<Decrement count={count} setCount={setCount}/>
   </div>
  )
}

export default App
