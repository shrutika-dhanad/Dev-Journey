import { useState } from 'react'
import Panel from './Components/Panel'
import './App.css'
import Input from './Components/Input'


function App() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [text, setText] = useState('')

  


  function handleChange(e){
    setText(e.target.value);
  }

 
  return (
   
    <div>
  
  < h1> India , America</h1>
    <Panel title="India"
     isActive={activeIndex===0} 
    onShow={()=>{setActiveIndex(0)}}>
      India is the Popular Country, i also lives in India.

     </Panel>

{/* second panel */}

    <Panel title="America"
     isActive={activeIndex===1}
      onShow={()=>{setActiveIndex(1)}}>
        America is Also a popular Country , America has a lot of Misiles and is a Rich Country!

</Panel>
<hr />
<Input Label="First Input : " value={text} setText={handleChange}/>
<hr />
<Input Label="Second Input" value={text} setText={handleChange}/>
<hr />



    </div>

  )
}

export default App
