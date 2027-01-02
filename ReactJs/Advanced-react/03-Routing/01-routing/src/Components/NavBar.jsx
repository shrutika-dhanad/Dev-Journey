import React from 'react'
import Dashboard from './Dashboard'
import {  NavLink } from 'react-router-dom'
import './NavBar.css' 
const NavBar = () => {
  return (
    <div>
    
        <ul>
            <li>
               <NavLink to="/home" className={({isActive}) => isActive ?"active-link" : " "}>Home</NavLink >
            </li>

            <li>
               <NavLink  to="/about" className={({isActive})=>isActive ?"active-link" : ""}>About</NavLink >
            </li>

            <li>
                <NavLink  to="/dashboard" className={({isActive})=>isActive ? "active-link" : " "}>Dashbooard</NavLink >
            </li>
        </ul>

    </div>
  )
}

export default NavBar