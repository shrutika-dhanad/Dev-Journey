import { useState } from "react";

function useToggel(intialvalue =false){
   const [value, setValue]= useState(intialvalue);

   const toggle = () =>{
    setValue(prevValue=> !prevValue);
   };

   return [value , toggle];
}
export default useToggel;