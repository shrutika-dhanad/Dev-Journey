import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Dashboard from './Components/Dashboard'
import About from './Components/About'
import Home from './Components/Home'


//router
const router=createBrowserRouter(
  [
    //route
    {
      path :"/",
      element:<Home/>
    },
    {
      path:"/about",
      element :<About/>
    },

    {
      path :"/dashboard",
      element:<Dashboard/>
    },
    
  ]
)


function App() {


  return (
    <>
    {/* here we can provide out routes to the router provider And
      this RouterProvider aplya application la context det ast Aply sagla routes cha
    */}
     <RouterProvider router={router}/>

    </>
  )
}

export default App
