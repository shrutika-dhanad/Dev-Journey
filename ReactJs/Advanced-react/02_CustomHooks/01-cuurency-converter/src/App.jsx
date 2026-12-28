import { useState } from 'react'
import './App.css'
import Input from './Components/Input'
function App() {
  const [count, setCount] = useState(0)

  return (
    <div >
    <h1 className='text-3xl bg-orange-600'>Cuurency App With Shrutika..!</h1>
   
   <Input/>

    </div>
  )
}

export default App
