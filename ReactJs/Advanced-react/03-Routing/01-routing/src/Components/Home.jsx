import React from 'react'
import { useNavigate } from 'react-router-dom';
const Home = () => {
const navigate= useNavigate();

  const handleClick=()=>{
    navigate('/about')
  }

  return (
    <div>
       <h2>Home Page</h2>
       <button onClick={handleClick}>
        Move to about page
       </button>



    </div>
  )
}

export default Home