import { useState } from 'react'
import Card from './Components/Card'
import TextCard from './Components/TextCard'
import './App.css'

function App() {
  const [name, setName]= useState('')
  const [brand, setBrand] = useState('')
  const [yop, setYop] = useState(0)

  return (
  
<div>

<Card  title="Card1" name={name} setName={setName}/>
<Card  title="Card2" name={name} setName={setName}/>

<br />

<TextCard title="brand 1 :" brand={brand} setBrand={setBrand} yop={yop} setYop={setYop}/>
<TextCard title="brand 2 :" brand={brand} setBrand={setBrand} yop={yop} setYop={setYop}/>
<TextCard title="brand 3 :" brand={brand} setBrand={setBrand} yop={yop} setYop={setYop}/>
{/* <TextCard subject="name of the brands :" brannd={brand} setBrand={setBrand} yop={yop} setYop={setYop}/>
<TextCard subject="name of the brands :" brannd={brand} setBrand={setBrand} yop={yop} setYop={setYop}/> */}


</div>

  )
}

export default App
