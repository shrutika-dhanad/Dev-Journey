import React from 'react'
import Dashboard from './Dashboard'

const NavBar = () => {
  return (
    <div>
    
        <ul>
            <li>
               <a href="/">Home</a>
            </li>

            <li>
               <a href="/about">About</a>
            </li>

            <li>
                <a href="/dashboard">Dashbooard</a>
            </li>
        </ul>

    </div>
  )
}

export default NavBar