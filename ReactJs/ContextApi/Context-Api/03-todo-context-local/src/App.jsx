import { useEffect, useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { TodoProvider } from './Contexts'

function App() {
  const [todos, setTodos] = useState([])

  const addTodo=(todo)=>{
    // prev array + new arr and todo in this is a seperate individual todo argument 
    setTodos((prev)=>[{id:Date.now() ,...todo} , ...prev])
  }
   
  const updateTodo=(is, todo)=>{
    setTodos((prev)=>prev.map((prevTodo)=>(prevTodo.id=== id ? todo : prevTodo)))
  }

  const deteteTodo=(id)=>{
   setTodos((prev)=>prev.filter((todo)=>todo.id !==id))
  }

  const toggleTodo=(id)=>{
    setTodos((prev)=> prev.map((prevTodo)=>
       prevTodo===id ?{...prevTodo, completed : !prevTodo.completed} 
     : prevTodo))
  }

  useEffect(()=>{
    const todos = JSON.parse(localStorage.getItem("todos"))
  },[])
  return (
      <TodoProvider value={{todos , addTodo, deleteTodo, updateTodo , toggleTodo}}>
    <div className='bg-[#172842] min-h-screen py-8' >
       <div className='w-full max-w-2xl mx-auto shadow-md
       rounded-lg px-4 py-3 text-white '>
          <h1 className='text-2xl font-bold text-center *:mb-8 mt-2'>
            Manage Your TOdos
          </h1>

          <div className='mb-4'>
            {/* Tod Form Goes here  */}
          </div>

             <div className='flex flex-wrap gap-y-3'>
              {/* Loop and TodoItem here */}
             </div>
       </div>
      
    </div>
    </TodoProvider>
  )
}

export default App
