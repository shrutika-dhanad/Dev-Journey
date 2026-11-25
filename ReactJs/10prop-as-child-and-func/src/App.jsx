import { useState } from 'react'
import Card from './Components/Card'
import Button from './Components/Button'
import './App.css'

function App() {
  const [count, setCount] = useState(0)


  function handleClick(){
    setCount(count+1)
  }
  return (
  <div>
<Card name="Shruti Dhanad">
<h1>learning react from Love Babbar</h1>
<p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. 
  Reiciendis voluptates consequuntur qui odit voluptas error quo magnam, necessitatibus vitae ipsam?</p>
  <h2>Pritesh Bhagwan Dhanad</h2>
</Card>

<Card children="Main ek children hoo">
 Hello jee kaise ho sare....!!   
</Card>


<Button increment={handleClick} 
text="Click me ">
  <h1>Count : {count}</h1>
</Button>
  </div>
  )
}
export default App

