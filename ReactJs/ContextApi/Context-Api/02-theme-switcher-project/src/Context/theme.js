import React from "react";
import { createContext, useContext } from "react";


export const ThemeContext = createContext({
    themeMode : "light" ,
    darkMode : () =>{},
    lightMode :() =>{}

    //jevha pn Context call krel tevha tyala theme pn bhetel and Hyya methods pn (
    //     // themeMode : "light" ,darkMode : () =>{},lightMode :() =>{} )

})


export const ThemeProvider = ThemeContext.Provider
 

//here we can create the custome hook and this hook also return th useContect/theme Context 
//so now we dont need to import useTheme func and useContext in other place 
// useTheme import the useContext and usecontext -> useContext give us a all
//  access of data which is inside in it (useContext)

//1.  we can create Context 
//2. we can create provider - which can wrap the component  and data
//3. we use useTheme function and when we want to access the data/method we can easily acces it by useTheme 

export default function useTheme(){
    return useContext(ThemeContext)
}