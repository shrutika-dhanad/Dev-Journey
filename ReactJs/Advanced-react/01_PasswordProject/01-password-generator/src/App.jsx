import { useCallback, useEffect, useRef, useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
   const[length, setLength]= useState(9)


  const [numberAllowed, setNumberAllowed] = useState(false);
 
  const [charAllowed, setCharAllowed] =useState(false);
 
  const [password, setPassword] = useState("");
  
    const passwordRef= useRef(null)



  const generatePassword= useCallback(()=>{
 
    let pass = ""
    let str="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

    if(numberAllowed)   str= str+"0123456789"  
    if(charAllowed)   str= str+"~!@#$%^&*()_-[]{}+=`"  
      

    for(let i=1; i<=length ; i++){
      let char= Math.floor(Math.random()* str.length +1)
      pass  +=str.charAt(char)
    }
    setPassword(pass)


  },
     [length, numberAllowed, charAllowed, setPassword])    
 
     const copyPasswordToClipboard=useCallback(()=>{
      passwordRef.current?.select()
      passwordRef.current.setSelectionRange(0,99)
           window.navigator.clipboard.writeText(password)
     },[password])
useEffect(()=>{
  generatePassword()
},[length, numberAllowed, charAllowed, generatePassword])
  return (
     <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8
     text-black bg-gray-800'>
     
     <h1 className='text-white text-center'>Password generator</h1>
     
      <div className='flex shadow rounded-lg overflow-hidden mb-4'>
        <input type="text"
        value={password}
        placeholder='Password'
        className='outline-none w-full py-1 px-3 bg-amber-200'
        readOnly
        ref={passwordRef}
         />
         <button onClick={copyPasswordToClipboard} className='  outline-none bg-blue-600 text-white px-3 py-05 shrink-0
         '>Copy</button>
      </div>
      <div className='flex text-sm gap-x-2'>
        <div className='flex items-center gap-x-1'>
          <input type="range"
          min={6}
          max={100}
          value={length}
          className='cursor-pointer'
          onChange={(e)=>{setLength(e.target.value)}}
           />
           <label className='text-white'> Length : {length}</label>
        </div>
              
              <div className='flex items-center gap-x-1'>
                <input type="checkbox"
                defaultChecked={numberAllowed}
                id='numberInput'
                onChange={()=>{setNumberAllowed((prev)=> !prev)}} />
                <label className='text-white' htmlFor="numberInput">Number</label>
              </div>
                
                <div className='flex items-center gap-x-1'>
                  <input type="checkbox" 
                  id="characterInput" 
                  onChange={()=>{
                    setCharAllowed((prev)=> !prev);

                  }} /> 
                   <label className='text-white' htmlFor="characterInput">Characters</label>
                </div>

                
        </div>
       
     </div>
  )
}

export default App
