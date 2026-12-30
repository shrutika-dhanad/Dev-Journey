import React from "react";
 import UserContext from "./UserContext";

 const UserContextProvider=({children})=>{
   const [user, setUser]= React.useState(null)
 

   //This file we written in jsx beause here we can  return the JSX
   

   return(
    <UserContext.Provider value={{user , setUser}}>
           {children}
    </UserContext.Provider>  
   ) 
}

export default UserContextProvider;
