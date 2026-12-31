import { useEffect, useState } from 'react'

import './App.css'
import { ThemeProvider } from './Context/theme'
import ThemeBtn from './Components/ThemeBtn';
import Card from './Components/Card';

function App() {
const [themeMode, setThemeMode]= useState('light')

const darkMode=()=>{
  setThemeMode('dark')
}
const lightMode= ()=>{
   setThemeMode('light')
}

//Actual Chnage in theme 


// - document → Access the HTML document.
// - querySelector('html') → Selects the HTML tag.
// - classList → Accesses the classes of that HTML element.
// - remove("light", "dark") → Removes both light and dark classes.

// ही line आपल्या HTML च्या <html> tag मधून light आणि dark या दोन्ही classes remove करते.
// Why?
// कारण एकाच वेळी दोन्ही theme classes लागू होऊ नयेत.

// classList :
// एखाद्या HTML element ला कोणत्या CSS classes दिल्या आहेत, त्या पाहण्यासाठी, 
// add करण्यासाठी किंवा remove करण्यासाठी classList वापरतात.

useEffect(()=>{
   
  document.querySelector('html').classList.remove('light' , 'dark')

  document.querySelector('html').classList.add(themeMode)
  // English: Adds the current value of themeMode as a class to the HTML tag.
// मराठी: themeMode मध्ये जी value आहे ती class म्हणून HTML tag ला add केली जाते.


},[themeMode])


  return (
    <ThemeProvider value={{themeMode, darkMode , lightMode}} >   //here we wrap all the components

     <div className='flex flex-wrap min-h-screen items-center'>
      <div className='w-full'>
         <div className='w-full max-w-sm mx-auto flex justify-end mb-4 '>
                <ThemeBtn />
         </div>

         <div className='w-full max-w-sm mx-auto'>
               <Card/>
         </div>
      </div>

     </div>
    
    </ThemeProvider>

   
  )
}

export default App
