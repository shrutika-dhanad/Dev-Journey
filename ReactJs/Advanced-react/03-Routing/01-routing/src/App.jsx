import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Dashboard from './Components/Dashboard'
import About from './Components/About'
import Home from './Components/Home'
import NavBar from './Components/NavBar';
import ParamComponent from './Components/ParamComponent'
import Courses from './Components/Courses'
import Reports from './Components/Reports'
import NotFound from './Components/NotFound'


//router
const router=createBrowserRouter(
  [
    //route
    {
      path :"/home",
      element:
      <div>
        <NavBar/>
        <Home/>
      </div>
    },
    {
      path:"/about",
      element :<div>
        <NavBar/>
        <About/>
      </div>
    },

    {
      path :"/dashboard",
      element:<div>
        <NavBar/>
        <Dashboard/>
      </div>,
      children:[
        {
          path:"courses",
          element:<Courses/>
        },

        {
          path:"reports",
          element:<Reports/>
        }
      ]
    },
    {
      path:"/student/:id",
      element:
      <div>
        <NavBar/>
        <ParamComponent/>
      </div>
    },
    {
     path:"*",
     element:<NotFound/>
    }
  ]
)


function App() {


  return (
    <>
    {/* here we can provide out routes to the router provider And
      this RouterProvider aplya application la context det ast Aply sagla routes cha
    */}
    

    <div>
       <RouterProvider router={router}  />
    </div>
      
    </>
  )
}

export default App
