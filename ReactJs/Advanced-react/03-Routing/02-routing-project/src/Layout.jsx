import React from 'react'
import Header from './Components/Header/Header'
import Footer from './Components/Footer/Footer'
import { Outlet } from 'react-router-dom'
import Home from './Components/Home/Home'
import About from './Components/About/About'
import Contact from './Components/Contact/Contact'

const Layout = () => {
  return (
    <>
        
 <Header/>
    <Outlet />
    <Footer />


    </>
  )
}

export default Layout